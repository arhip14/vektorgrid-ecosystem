FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app
COPY pnpm-workspace.yaml package.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/ ./packages/
RUN pnpm install --filter @vektorgrid/web...
COPY apps/web ./apps/web
RUN pnpm --filter @vektorgrid/web build
EXPOSE 3000
CMD ["pnpm", "--filter", "@vektorgrid/web", "start"]
