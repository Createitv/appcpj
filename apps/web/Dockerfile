# ==============================================================================
# 软件测评君 Web (Astro 5 SSG + Pagefind + Caddy HTTP/3) — Sealos Dockerfile
# ==============================================================================
FROM node:22-bookworm-slim AS builder
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@10.26.0 --activate

WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/web/package.json ./apps/web/
RUN pnpm install --frozen-lockfile --filter @app-picks/web...

COPY packages/shared ./packages/shared
COPY apps/web ./apps/web

ARG SITE_TARGET=cn
ARG SITE_URL=https://appcpj.com
ARG CMS_API_URL=""
ARG PUBLIC_CMS_API_URL=""
ARG PUBLIC_WECHAT_APP_ID=""
ARG PUBLIC_ARTALK_SERVER=""
ARG PUBLIC_ARTALK_SITE="软件测评君"
ARG PUBLIC_UMAMI_SCRIPT_URL=""
ARG PUBLIC_UMAMI_WEBSITE_ID=""

ENV SITE_TARGET=${SITE_TARGET}
ENV SITE_URL=${SITE_URL}
ENV CMS_API_URL=${CMS_API_URL}
ENV PUBLIC_CMS_API_URL=${PUBLIC_CMS_API_URL}
ENV PUBLIC_WECHAT_APP_ID=${PUBLIC_WECHAT_APP_ID}
ENV PUBLIC_ARTALK_SERVER=${PUBLIC_ARTALK_SERVER}
ENV PUBLIC_ARTALK_SITE=${PUBLIC_ARTALK_SITE}
ENV PUBLIC_UMAMI_SCRIPT_URL=${PUBLIC_UMAMI_SCRIPT_URL}
ENV PUBLIC_UMAMI_WEBSITE_ID=${PUBLIC_UMAMI_WEBSITE_ID}

RUN pnpm --filter @app-picks/web build

FROM caddy:2-alpine AS runner
COPY apps/web/Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/apps/web/dist /srv
EXPOSE 8080/tcp
EXPOSE 8080/udp
