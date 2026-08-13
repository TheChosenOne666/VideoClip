# 注意：本服务属于 pnpm workspace，构建上下文需包含仓库根（含 pnpm-lock.yaml、packages/shared）。
# 推荐配合根目录 docker-compose 使用：docker compose build render
FROM node:20-bookworm

WORKDIR /repo

RUN corepack enable

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* ./
COPY packages/shared ./packages/shared
COPY apps/render ./apps/render

RUN pnpm install --filter @vca/render...

EXPOSE 3002

CMD ["pnpm", "--filter", "@vca/render", "start"]
