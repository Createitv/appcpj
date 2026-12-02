import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor', 'member');
  CREATE TYPE "public"."enum_apps_platforms" AS ENUM('ios', 'windows', 'macos', 'android', 'linux');
  CREATE TYPE "public"."enum_apps_download_channels_channel_type" AS ENUM('official', 'github', 'quark', 'lanzou', 'winget', 'homebrew', 'appstore', 'playstore', 'fdroid', 'other');
  CREATE TYPE "public"."enum_apps_site_target" AS ENUM('cn', 'global');
  CREATE TYPE "public"."enum_apps_pricing" AS ENUM('open-source', 'free', 'freemium', 'paid');
  CREATE TYPE "public"."enum_apps_video_provider" AS ENUM('bilibili', 'youtube', 'self-hosted');
  CREATE TYPE "public"."enum_categories_site_target" AS ENUM('cn', 'global');
  CREATE TYPE "public"."enum_topics_site_target" AS ENUM('cn', 'global');
  CREATE TYPE "public"."enum_tags_site_target" AS ENUM('cn', 'global');
  CREATE TYPE "public"."enum_tutorial_series_episodes_video_provider" AS ENUM('bilibili', 'youtube', 'direct-hls');
  CREATE TYPE "public"."enum_tutorial_series_site_target" AS ENUM('cn', 'global');
  CREATE TYPE "public"."enum_tutorial_series_difficulty" AS ENUM('beginner', 'intermediate', 'advanced');
  CREATE TYPE "public"."enum_tutorial_series_status" AS ENUM('ongoing', 'completed');
  CREATE TYPE "public"."enum_product_submissions_platforms" AS ENUM('windows', 'macos', 'ios', 'android', 'linux');
  CREATE TYPE "public"."enum_product_submissions_submitter_role" AS ENUM('user_recommend', 'official_developer');
  CREATE TYPE "public"."enum_product_submissions_pricing_model" AS ENUM('open-source', 'free', 'freemium', 'paid');
  CREATE TYPE "public"."enum_product_submissions_status" AS ENUM('pending_review', 'approved', 'rejected');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"display_name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor',
  	"wechat_open_id" varchar,
  	"wechat_union_id" varchar,
  	"wechat_avatar_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "apps_platforms" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_apps_platforms",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "apps_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "apps_best_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "apps_skip_if" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "apps_download_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"channel_type" "enum_apps_download_channels_channel_type" NOT NULL,
  	"note" varchar,
  	"extract_code" varchar,
  	"install_command" varchar
  );
  
  CREATE TABLE "apps_video_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"start_offset" numeric NOT NULL,
  	"end_offset" numeric,
  	"summary" varchar NOT NULL
  );
  
  CREATE TABLE "apps_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "apps_changelog_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "apps_changelog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"version" varchar NOT NULL,
  	"date" varchar NOT NULL
  );
  
  CREATE TABLE "apps" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_target" "enum_apps_site_target" DEFAULT 'cn' NOT NULL,
  	"slug" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"subtitle" varchar NOT NULL,
  	"tldr" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"body_markdown" varchar NOT NULL,
  	"category_id" integer NOT NULL,
  	"version" varchar NOT NULL,
  	"size_display" varchar NOT NULL,
  	"os_requirements" varchar NOT NULL,
  	"license" varchar NOT NULL,
  	"pricing" "enum_apps_pricing" DEFAULT 'free' NOT NULL,
  	"pricing_label" varchar NOT NULL,
  	"ad_free" boolean DEFAULT true,
  	"ad_free_note" varchar NOT NULL,
  	"network_requirement" varchar NOT NULL,
  	"open_source" boolean DEFAULT false,
  	"official_url" varchar NOT NULL,
  	"github_url" varchar,
  	"tested_env" varchar NOT NULL,
  	"verified_date" varchar NOT NULL,
  	"rating" numeric DEFAULT 4.8,
  	"review_author" varchar NOT NULL,
  	"video_title" varchar,
  	"video_description" varchar,
  	"video_provider" "enum_apps_video_provider",
  	"video_video_id" varchar,
  	"video_embed_url" varchar,
  	"video_watch_url" varchar,
  	"video_duration_iso" varchar,
  	"video_duration_display" varchar,
  	"video_upload_date" varchar,
  	"video_thumbnail_url" varchar,
  	"video_poster_alt" varchar,
  	"cover_image_id" integer,
  	"featured" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "apps_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"apps_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_target" "enum_categories_site_target" DEFAULT 'cn' NOT NULL,
  	"slug" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "topics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_target" "enum_topics_site_target" DEFAULT 'cn' NOT NULL,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"tldr" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"badge" varchar NOT NULL,
  	"editor_note" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "topics_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"apps_id" integer
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_target" "enum_tags_site_target" DEFAULT 'cn' NOT NULL,
  	"slug" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "tutorial_series_episodes_key_takeaways" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "tutorial_series_episodes_timestamps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar NOT NULL,
  	"seconds" numeric NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "tutorial_series_episodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"episode_number" numeric NOT NULL,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"duration" varchar NOT NULL,
  	"duration_seconds" numeric NOT NULL,
  	"summary" varchar NOT NULL,
  	"video_provider" "enum_tutorial_series_episodes_video_provider" DEFAULT 'bilibili' NOT NULL,
  	"video_id" varchar NOT NULL,
  	"embed_url" varchar NOT NULL,
  	"watch_url" varchar,
  	"notes_markdown" varchar NOT NULL,
  	"free_preview" boolean DEFAULT true
  );
  
  CREATE TABLE "tutorial_series" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_target" "enum_tutorial_series_site_target" DEFAULT 'cn' NOT NULL,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"subtitle" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"cover_theme" varchar DEFAULT 'obsidian-nebula',
  	"accent_color" varchar DEFAULT '#7C3AED',
  	"difficulty" "enum_tutorial_series_difficulty" DEFAULT 'beginner' NOT NULL,
  	"status" "enum_tutorial_series_status" DEFAULT 'ongoing' NOT NULL,
  	"instructor" varchar DEFAULT '林澈 · 软件测评君编辑部' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tutorial_series_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"apps_id" integer
  );
  
  CREATE TABLE "product_submissions_platforms" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_product_submissions_platforms",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "product_submissions_screenshot_urls" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "product_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"app_name" varchar NOT NULL,
  	"tagline" varchar NOT NULL,
  	"official_url" varchar NOT NULL,
  	"submitter_role" "enum_product_submissions_submitter_role" DEFAULT 'user_recommend' NOT NULL,
  	"category_slug" varchar NOT NULL,
  	"pricing_model" "enum_product_submissions_pricing_model" DEFAULT 'open-source' NOT NULL,
  	"highlights" varchar NOT NULL,
  	"video_url" varchar,
  	"submitter_wechat_open_id" varchar NOT NULL,
  	"submitter_nickname" varchar NOT NULL,
  	"status" "enum_product_submissions_status" DEFAULT 'pending_review' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"apps_id" integer,
  	"categories_id" integer,
  	"topics_id" integer,
  	"tags_id" integer,
  	"media_id" integer,
  	"tutorial_series_id" integer,
  	"product_submissions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_platforms" ADD CONSTRAINT "apps_platforms_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_same_as" ADD CONSTRAINT "apps_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_best_for" ADD CONSTRAINT "apps_best_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_skip_if" ADD CONSTRAINT "apps_skip_if_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_download_channels" ADD CONSTRAINT "apps_download_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_video_chapters" ADD CONSTRAINT "apps_video_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_faqs" ADD CONSTRAINT "apps_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_changelog_highlights" ADD CONSTRAINT "apps_changelog_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps_changelog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_changelog" ADD CONSTRAINT "apps_changelog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps" ADD CONSTRAINT "apps_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "apps" ADD CONSTRAINT "apps_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "apps_rels" ADD CONSTRAINT "apps_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_rels" ADD CONSTRAINT "apps_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apps_rels" ADD CONSTRAINT "apps_rels_apps_fk" FOREIGN KEY ("apps_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "topics_rels" ADD CONSTRAINT "topics_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "topics_rels" ADD CONSTRAINT "topics_rels_apps_fk" FOREIGN KEY ("apps_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutorial_series_episodes_key_takeaways" ADD CONSTRAINT "tutorial_series_episodes_key_takeaways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tutorial_series_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutorial_series_episodes_timestamps" ADD CONSTRAINT "tutorial_series_episodes_timestamps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tutorial_series_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutorial_series_episodes" ADD CONSTRAINT "tutorial_series_episodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tutorial_series"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutorial_series_rels" ADD CONSTRAINT "tutorial_series_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tutorial_series"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutorial_series_rels" ADD CONSTRAINT "tutorial_series_rels_apps_fk" FOREIGN KEY ("apps_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_submissions_platforms" ADD CONSTRAINT "product_submissions_platforms_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_submissions_screenshot_urls" ADD CONSTRAINT "product_submissions_screenshot_urls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_apps_fk" FOREIGN KEY ("apps_id") REFERENCES "public"."apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_topics_fk" FOREIGN KEY ("topics_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tutorial_series_fk" FOREIGN KEY ("tutorial_series_id") REFERENCES "public"."tutorial_series"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_submissions_fk" FOREIGN KEY ("product_submissions_id") REFERENCES "public"."product_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "users_wechat_open_id_idx" ON "users" USING btree ("wechat_open_id");
  CREATE INDEX "users_wechat_union_id_idx" ON "users" USING btree ("wechat_union_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "apps_platforms_order_idx" ON "apps_platforms" USING btree ("order");
  CREATE INDEX "apps_platforms_parent_idx" ON "apps_platforms" USING btree ("parent_id");
  CREATE INDEX "apps_same_as_order_idx" ON "apps_same_as" USING btree ("_order");
  CREATE INDEX "apps_same_as_parent_id_idx" ON "apps_same_as" USING btree ("_parent_id");
  CREATE INDEX "apps_best_for_order_idx" ON "apps_best_for" USING btree ("_order");
  CREATE INDEX "apps_best_for_parent_id_idx" ON "apps_best_for" USING btree ("_parent_id");
  CREATE INDEX "apps_skip_if_order_idx" ON "apps_skip_if" USING btree ("_order");
  CREATE INDEX "apps_skip_if_parent_id_idx" ON "apps_skip_if" USING btree ("_parent_id");
  CREATE INDEX "apps_download_channels_order_idx" ON "apps_download_channels" USING btree ("_order");
  CREATE INDEX "apps_download_channels_parent_id_idx" ON "apps_download_channels" USING btree ("_parent_id");
  CREATE INDEX "apps_video_chapters_order_idx" ON "apps_video_chapters" USING btree ("_order");
  CREATE INDEX "apps_video_chapters_parent_id_idx" ON "apps_video_chapters" USING btree ("_parent_id");
  CREATE INDEX "apps_faqs_order_idx" ON "apps_faqs" USING btree ("_order");
  CREATE INDEX "apps_faqs_parent_id_idx" ON "apps_faqs" USING btree ("_parent_id");
  CREATE INDEX "apps_changelog_highlights_order_idx" ON "apps_changelog_highlights" USING btree ("_order");
  CREATE INDEX "apps_changelog_highlights_parent_id_idx" ON "apps_changelog_highlights" USING btree ("_parent_id");
  CREATE INDEX "apps_changelog_order_idx" ON "apps_changelog" USING btree ("_order");
  CREATE INDEX "apps_changelog_parent_id_idx" ON "apps_changelog" USING btree ("_parent_id");
  CREATE INDEX "apps_site_target_idx" ON "apps" USING btree ("site_target");
  CREATE INDEX "apps_slug_idx" ON "apps" USING btree ("slug");
  CREATE INDEX "apps_category_idx" ON "apps" USING btree ("category_id");
  CREATE INDEX "apps_cover_image_idx" ON "apps" USING btree ("cover_image_id");
  CREATE INDEX "apps_updated_at_idx" ON "apps" USING btree ("updated_at");
  CREATE INDEX "apps_created_at_idx" ON "apps" USING btree ("created_at");
  CREATE INDEX "apps_rels_order_idx" ON "apps_rels" USING btree ("order");
  CREATE INDEX "apps_rels_parent_idx" ON "apps_rels" USING btree ("parent_id");
  CREATE INDEX "apps_rels_path_idx" ON "apps_rels" USING btree ("path");
  CREATE INDEX "apps_rels_tags_id_idx" ON "apps_rels" USING btree ("tags_id");
  CREATE INDEX "apps_rels_apps_id_idx" ON "apps_rels" USING btree ("apps_id");
  CREATE INDEX "categories_site_target_idx" ON "categories" USING btree ("site_target");
  CREATE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "topics_site_target_idx" ON "topics" USING btree ("site_target");
  CREATE INDEX "topics_slug_idx" ON "topics" USING btree ("slug");
  CREATE INDEX "topics_updated_at_idx" ON "topics" USING btree ("updated_at");
  CREATE INDEX "topics_created_at_idx" ON "topics" USING btree ("created_at");
  CREATE INDEX "topics_rels_order_idx" ON "topics_rels" USING btree ("order");
  CREATE INDEX "topics_rels_parent_idx" ON "topics_rels" USING btree ("parent_id");
  CREATE INDEX "topics_rels_path_idx" ON "topics_rels" USING btree ("path");
  CREATE INDEX "topics_rels_apps_id_idx" ON "topics_rels" USING btree ("apps_id");
  CREATE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "tutorial_series_episodes_key_takeaways_order_idx" ON "tutorial_series_episodes_key_takeaways" USING btree ("_order");
  CREATE INDEX "tutorial_series_episodes_key_takeaways_parent_id_idx" ON "tutorial_series_episodes_key_takeaways" USING btree ("_parent_id");
  CREATE INDEX "tutorial_series_episodes_timestamps_order_idx" ON "tutorial_series_episodes_timestamps" USING btree ("_order");
  CREATE INDEX "tutorial_series_episodes_timestamps_parent_id_idx" ON "tutorial_series_episodes_timestamps" USING btree ("_parent_id");
  CREATE INDEX "tutorial_series_episodes_order_idx" ON "tutorial_series_episodes" USING btree ("_order");
  CREATE INDEX "tutorial_series_episodes_parent_id_idx" ON "tutorial_series_episodes" USING btree ("_parent_id");
  CREATE INDEX "tutorial_series_site_target_idx" ON "tutorial_series" USING btree ("site_target");
  CREATE INDEX "tutorial_series_slug_idx" ON "tutorial_series" USING btree ("slug");
  CREATE INDEX "tutorial_series_updated_at_idx" ON "tutorial_series" USING btree ("updated_at");
  CREATE INDEX "tutorial_series_created_at_idx" ON "tutorial_series" USING btree ("created_at");
  CREATE INDEX "tutorial_series_rels_order_idx" ON "tutorial_series_rels" USING btree ("order");
  CREATE INDEX "tutorial_series_rels_parent_idx" ON "tutorial_series_rels" USING btree ("parent_id");
  CREATE INDEX "tutorial_series_rels_path_idx" ON "tutorial_series_rels" USING btree ("path");
  CREATE INDEX "tutorial_series_rels_apps_id_idx" ON "tutorial_series_rels" USING btree ("apps_id");
  CREATE INDEX "product_submissions_platforms_order_idx" ON "product_submissions_platforms" USING btree ("order");
  CREATE INDEX "product_submissions_platforms_parent_idx" ON "product_submissions_platforms" USING btree ("parent_id");
  CREATE INDEX "product_submissions_screenshot_urls_order_idx" ON "product_submissions_screenshot_urls" USING btree ("_order");
  CREATE INDEX "product_submissions_screenshot_urls_parent_id_idx" ON "product_submissions_screenshot_urls" USING btree ("_parent_id");
  CREATE INDEX "product_submissions_submitter_wechat_open_id_idx" ON "product_submissions" USING btree ("submitter_wechat_open_id");
  CREATE INDEX "product_submissions_status_idx" ON "product_submissions" USING btree ("status");
  CREATE INDEX "product_submissions_updated_at_idx" ON "product_submissions" USING btree ("updated_at");
  CREATE INDEX "product_submissions_created_at_idx" ON "product_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_apps_id_idx" ON "payload_locked_documents_rels" USING btree ("apps_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_topics_id_idx" ON "payload_locked_documents_rels" USING btree ("topics_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_tutorial_series_id_idx" ON "payload_locked_documents_rels" USING btree ("tutorial_series_id");
  CREATE INDEX "payload_locked_documents_rels_product_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("product_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "apps_platforms" CASCADE;
  DROP TABLE "apps_same_as" CASCADE;
  DROP TABLE "apps_best_for" CASCADE;
  DROP TABLE "apps_skip_if" CASCADE;
  DROP TABLE "apps_download_channels" CASCADE;
  DROP TABLE "apps_video_chapters" CASCADE;
  DROP TABLE "apps_faqs" CASCADE;
  DROP TABLE "apps_changelog_highlights" CASCADE;
  DROP TABLE "apps_changelog" CASCADE;
  DROP TABLE "apps" CASCADE;
  DROP TABLE "apps_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "topics" CASCADE;
  DROP TABLE "topics_rels" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "tutorial_series_episodes_key_takeaways" CASCADE;
  DROP TABLE "tutorial_series_episodes_timestamps" CASCADE;
  DROP TABLE "tutorial_series_episodes" CASCADE;
  DROP TABLE "tutorial_series" CASCADE;
  DROP TABLE "tutorial_series_rels" CASCADE;
  DROP TABLE "product_submissions_platforms" CASCADE;
  DROP TABLE "product_submissions_screenshot_urls" CASCADE;
  DROP TABLE "product_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_apps_platforms";
  DROP TYPE "public"."enum_apps_download_channels_channel_type";
  DROP TYPE "public"."enum_apps_site_target";
  DROP TYPE "public"."enum_apps_pricing";
  DROP TYPE "public"."enum_apps_video_provider";
  DROP TYPE "public"."enum_categories_site_target";
  DROP TYPE "public"."enum_topics_site_target";
  DROP TYPE "public"."enum_tags_site_target";
  DROP TYPE "public"."enum_tutorial_series_episodes_video_provider";
  DROP TYPE "public"."enum_tutorial_series_site_target";
  DROP TYPE "public"."enum_tutorial_series_difficulty";
  DROP TYPE "public"."enum_tutorial_series_status";
  DROP TYPE "public"."enum_product_submissions_platforms";
  DROP TYPE "public"."enum_product_submissions_submitter_role";
  DROP TYPE "public"."enum_product_submissions_pricing_model";
  DROP TYPE "public"."enum_product_submissions_status";`)
}
