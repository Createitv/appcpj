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

export default buildConfig({
  serverURL: process.env.CMS_PUBLIC_URL || 'http://localhost:3001',
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — App Picks CMS',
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
    pool: {
      connectionString:
        process.env.DATABASE_URI ||
        'postgres://postgres:postgres@localhost:5432/cms_db',
      max: deployEnv === 'cloudflare' ? 5 : 10,
    },
  }),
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
