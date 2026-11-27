FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY pnpm-workspace.yaml package.json ./
COPY apps/api/package.json ./apps/api/
COPY packages/ ./packages/
RUN pnpm install --filter @vektorgrid/api...
COPY apps/api ./apps/api
RUN pnpm --filter @vektorgrid/api prisma generate
RUN pnpm --filter @vektorgrid/api build
EXPOSE 4000
CMD ["node", "apps/api/dist/main.js"]
