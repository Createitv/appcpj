import type { CollectionAfterChangeHook } from 'payload';

export function createRebuildWebhookHook(
  collectionName: 'apps' | 'topics' | 'tutorial-series',
): CollectionAfterChangeHook {
  return async ({ doc, operation, req }) => {
    if (req.context?.skipRebuildWebhook) {
      return doc;
    }
    const webhookUrl = process.env.ASTRO_REBUILD_WEBHOOK_URL;
    if (!webhookUrl) {
      return doc;
    }

    const secret = process.env.ASTRO_REBUILD_WEBHOOK_SECRET ?? '';
    const siteTarget =
      typeof doc === 'object' && doc !== null && 'siteTarget' in doc
        ? String((doc as Record<string, unknown>).siteTarget ?? 'cn')
        : 'cn';
    const slug =
      typeof doc === 'object' && doc !== null && 'slug' in doc
        ? String((doc as Record<string, unknown>).slug ?? '')
        : '';

    const payloadBody = JSON.stringify({
      event: `${collectionName}.${operation}`,
      collection: collectionName,
      operation,
      siteTarget,
      slug,
      timestamp: new Date().toISOString(),
    });

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(secret ? { 'X-App-Picks-Secret': secret } : {}),
        },
        body: payloadBody,
      });

      if (!response.ok) {
        req.payload.logger.warn(
          `[rebuild-webhook] Non-OK status ${response.status} for ${collectionName}/${slug}`,
        );
      } else {
        req.payload.logger.info(
          `[rebuild-webhook] Triggered Astro SSG rebuild for ${collectionName}/${slug} (${siteTarget})`,
        );
      }
    } catch (err) {
      req.payload.logger.error(
        `[rebuild-webhook] Failed to trigger Astro SSG rebuild: ${err instanceof Error ? err.message : String(err)}`,
      );
    }

    return doc;
  };
}
