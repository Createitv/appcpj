import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import sharp from 'sharp';
import { Users } from './collections/Users.js';
import { Apps } from './collections/Apps.js';
import { Categories } from './collections/Categories.js';
import { Topics } from './collections/Topics.js';
import { Tags } from './collections/Tags.js';
import { Media } from './collections/Media.js';
import { TutorialSeries } from './collections/TutorialSeries.js';
import { ProductSubmissions } from './collections/ProductSubmissions.js';
import { wechatAuthEndpoints } from './endpoints/wechatAuth.js';
import { migrations } from './migrations/index.js';
import { seedInitialData } from './seed.js';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/**
 * Dual-environment deployment mode:
 * - DEPLOY_ENV=sealos (default): Sealos PostgreSQL + Sealos S3 Object Storage
 * - DEPLOY_ENV=cloudflare: Cloudflare Workers (Hyperdrive Postgres or swap to
 *   @payloadcms/db-d1-sqlite with D1 binding in wrangler.jsonc) + Cloudflare R2 S3 API
 */
const deployEnv = process.env.DEPLOY_ENV === 'cloudflare' ? 'cloudflare' : 'sealos';

const s3Enabled = Boolean(
  process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY,
);

const allowedOrigins = Array.from(
  new Set(
    [
      'https://appcpj.com',
      'https://www.appcpj.com',
      'https://cms.appcpj.com',
      'https://appcpj-web-ssqii65n.sealosgzg.site',
      'https://appcpj-cms-ssqii65n.sealosgzg.site',
      'https://appcpj-web-ewryfpxj.sealosbja.site',
      'https://appcpj-cms-ewryfpxj.sealosbja.site',
      'http://localhost:4321',
      'http://localhost:3001',
      process.env.CMS_PUBLIC_URL,
      process.env.WEB_PUBLIC_URL,
    ].filter((origin): origin is string => Boolean(origin && origin.trim())),
  ),
);

const shouldPushSchema = process.env.PAYLOAD_DB_PUSH !== 'false';

export default buildConfig({
  serverURL: process.env.CMS_PUBLIC_URL || 'http://localhost:3001',
  cors: allowedOrigins,
  csrf: allowedOrigins,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — 软件测评君 CMS',
    },
  },
  collections: [Users, Apps, Categories, Topics, Tags, Media, TutorialSeries, ProductSubmissions],
  endpoints: wechatAuthEndpoints,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-only-insecure-secret-change-me',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    push: shouldPushSchema,
    prodMigrations: shouldPushSchema ? migrations : undefined,
    pool: {
      connectionString:
        process.env.DATABASE_URI ||
        'postgres://postgres:postgres@localhost:5432/cms_db',
      max: deployEnv === 'cloudflare' ? 5 : 10,
    },
  }),
  onInit: async (payload) => {
    await seedInitialData(payload);
  },
  plugins: [
    ...(s3Enabled
      ? [
          s3Storage({
            collections: {
              media: {
                prefix: deployEnv === 'cloudflare' ? 'r2-media' : 'sealos-media',
              },
            },
            bucket: process.env.S3_BUCKET || 'app-picks-media',
            config: {
              region: process.env.S3_REGION || 'us-east-1',
              endpoint: process.env.S3_ENDPOINT,
              forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
              },
            },
          }),
        ]
      : []),
  ],
  sharp,
});
