# App Picks Deployment Guide — Sealos (CN Primary) & Cloudflare (Global)

## 1. Domestic Production Architecture on Sealos (`SITE_TARGET=cn`)

To minimize cloud costs while keeping every service isolated and maintainable, run **1 shared PostgreSQL cluster**, **1 Sealos Object Storage (S3) bucket**, and **4 lightweight App Launchpad containers**.

### Step 1: Provision Shared PostgreSQL (Sealos Database App)

Create one PostgreSQL 16 cluster (e.g. `app-picks-pg`) in Sealos Database, then create three isolated logical databases inside it:

```sql
CREATE DATABASE cms_db;
CREATE DATABASE artalk_db;
CREATE DATABASE umami_db;
```

### Step 2: Provision Sealos Object Storage (S3)

Create one public-read bucket named `app-picks-media` in Sealos Object Storage and record:
- `S3_ENDPOINT` (e.g. `https://objectstorageapi.hzh.sealos.run`)
- `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY`
- `S3_BUCKET=app-picks-media`

### Step 3: Deploy 4 Containers on Sealos 广州腾讯云 (`gzg.sealos.run`, namespace `ns-ssqii65n`)

Production-verified Kubernetes manifests are maintained under [`deploy/sealos/k8s/`](./k8s/):
- `k8s/init-dbs.sql` — idempotent PostgreSQL database initialization (`appcpj_cms`, `appcpj_comment`, `appcpj_analytics`)
- `k8s/01-infra.yaml` — `ObjectStorageBucket` (`appcpj-media`), cert-manager `Issuer`, and TLS `Certificate` resources
- `k8s/02-workloads.yaml` — `Deployment` and `Service` manifests for all 4 services (credentials injected via `secretKeyRef` from `dev-tencent-conn-credential`, `object-storage-key-ssqii65n-appcpj-media`, and `appcpj-secrets` including `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, and optional `GITHUB_CLIENT_SECRET`)
- `k8s/03-ingresses.yaml` — generated `.sealosgzg.site` Ingresses (`wildcard-cert`, with same-origin `/api/*` routing to `appcpj-cms:3001`) and split custom-domain Ingresses

| # | Container | Image / Build Context | Port | Database / Storage | CNAME Target (`.sealosgzg.site`) | Purpose |
|---|---|---|---|---|---|---|
| 1 | `appcpj-web` | `ghcr.io/createitv/appcpj-web:latest` (`caddy:2-alpine`, HTTP/3 + zstd/gzip) | `8080` | None (pure static SSG + Pagefind) | `appcpj-web-ssqii65n.sealosgzg.site` | Public CN frontend (`https://appcpj.com`, `https://www.appcpj.com`) |
| 2 | `appcpj-cms` | `ghcr.io/createitv/appcpj-cms:latest` (Payload CMS 3.x) | `3001` | `appcpj_cms` + `appcpj-media` (S3) | `appcpj-cms-ssqii65n.sealosgzg.site` | Headless CMS admin, OAuth & REST API (`https://cms.appcpj.com`) |
| 3 | `appcpj-comment` | `artalk/artalk-go:latest` | `23366` | `appcpj_comment` | `appcpj-comment-ssqii65n.sealosgzg.site` | Self-hosted Chinese community comments (`https://comment.appcpj.com`) |
| 4 | `appcpj-analytics` | `ghcr.io/umami-software/umami:postgresql-latest` | `3000` | `appcpj_analytics` | `appcpj-analytics-ssqii65n.sealosgzg.site` | Cookie-free privacy analytics (`https://analytics.appcpj.com`) |

Apply in order after creating the `appcpj-secrets` Secret and running `k8s/init-dbs.sql`:

```bash
kubectl apply -f deploy/sealos/k8s/01-infra.yaml
kubectl apply -f deploy/sealos/k8s/02-workloads.yaml
kubectl apply -f deploy/sealos/k8s/03-ingresses.yaml
```

### Step 4: Wire Rebuild Webhook & Incremental SEO Push

1. Set `ASTRO_REBUILD_WEBHOOK_URL` and `ASTRO_REBUILD_WEBHOOK_SECRET` in `appcpj-cms` so publishing/updating any `Apps` or `Topics` entry triggers your CI/CD rebuild of `appcpj-web`.
2. In your post-build CI job, run the incremental indexing push script:

```bash
SITE_TARGET=cn \
BAIDU_PUSH_SITE=https://appcpj.com \
BAIDU_PUSH_TOKEN=your-baidu-token \
INDEXNOW_HOST=appcpj.com \
INDEXNOW_KEY=your-indexnow-key \
pnpm seo:push
```

---

## 2. Overseas Production Architecture on Cloudflare (`SITE_TARGET=global`)

### Frontend (`apps/web`)
Build with `SITE_TARGET=global` and deploy directly via Cloudflare Workers Static Assets using `apps/web/wrangler.jsonc`:

```bash
SITE_TARGET=global SITE_URL=https://app-picks.dev pnpm build:global
npx wrangler deploy --config apps/web/wrangler.jsonc
```

### CMS (`apps/cms`)
Use `DEPLOY_ENV=cloudflare` with `apps/cms/wrangler.jsonc` (Cloudflare D1 / Hyperdrive PostgreSQL + Cloudflare R2 bucket `app-picks-media`).

### Cloudflare AI Bot & GEO Firewall Checklist (Mandatory for Global GEO)

Cloudflare defaults can silently block AI search crawlers and zero out GEO citations. Before going live on Cloudflare, verify every item below:

- [ ] **Security → Bots → AI Scrapers and Crawlers**: Ensure **Block AI Scrapers and Crawlers** is **DISABLED** (or explicitly allow search/citation crawlers).
- [ ] **WAF Custom Rule (Allow Search & AI Bots)**: Explicitly skip challenges/blocks for verified user agents:
  - `Googlebot`, `Bingbot`
  - `OAI-SearchBot`, `GPTBot`
  - `PerplexityBot`, `ClaudeBot`, `Google-Extended`
- [ ] **Verify `robots.txt`**: Confirm `https://app-picks.dev/robots.txt` returns HTTP `200` with explicit `Allow: /` rules for all AI bots above.
- [ ] **Verify LLM Corpus Endpoints**: Confirm `https://app-picks.dev/llms.txt`, `https://app-picks.dev/llms-full.txt`, and `https://app-picks.dev/app/localsend.md` return HTTP `200` without Cloudflare Managed Challenge pages.
- [ ] **IndexNow Key File**: Place `<INDEXNOW_KEY>.txt` in `apps/web/public/` and run `SITE_TARGET=global pnpm seo:push` after each deploy.
