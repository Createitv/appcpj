# ==============================================================================
# App Picks CMS (Payload CMS 3.x) — Sealos App Launchpad Production Dockerfile
# ==============================================================================
FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@10.26.0 --activate

FROM base AS deps
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/cms/package.json ./apps/cms/
RUN pnpm install --frozen-lockfile --filter @app-picks/cms...

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/packages/shared/node_modules ./packages/shared/node_modules
COPY --from=deps /app/apps/cms/node_modules ./apps/cms/node_modules
COPY tsconfig.base.json ./
COPY packages/shared ./packages/shared
COPY apps/cms ./apps/cms
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @app-picks/cms build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3001
ENV HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/.next/static ./apps/cms/.next/static

USER nextjs
EXPOSE 3001
CMD ["node", "apps/cms/server.js"]
