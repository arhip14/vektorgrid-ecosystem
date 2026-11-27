#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "1. Starting Docker (PostgreSQL, Redis, Mailpit)..."
docker compose up -d postgres redis mailpit

echo "2. Freeing ports 3000 & 4000..."
lsof -ti :4000 | xargs kill -9 2>/dev/null || true
lsof -ti :3000 | xargs kill -9 2>/dev/null || true

echo "3. Building Backend API..."
pnpm --filter @vektorgrid/api exec tsc

echo "4. Starting API (4000) & Web (3000)..."
trap 'kill 0' EXIT
node --env-file=apps/api/.env apps/api/dist/main.js &
pnpm --filter @vektorgrid/web dev &

sleep 3
echo "5. Opening browser..."
open "http://localhost:3000"
open "http://localhost:8025"

wait
