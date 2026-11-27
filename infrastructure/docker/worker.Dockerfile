FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY pnpm-workspace.yaml package.json ./
COPY apps/worker/package.json ./apps/worker/
RUN pnpm install --filter @vektorgrid/worker...
COPY apps/worker ./apps/worker
RUN pnpm --filter @vektorgrid/worker build
CMD ["node", "apps/worker/dist/index.js"]
