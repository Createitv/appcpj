import type { APIRoute } from 'astro';
import { siteConfig } from '../config/sites.js';

export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>${siteConfig.siteName}</ShortName>
  <Description>${siteConfig.description}</Description>
  <InputEncoding>UTF-8</InputEncoding>
  <Image width="32" height="32" type="image/png">${siteConfig.siteUrl}/favicon-32x32.png</Image>
  <Url type="text/html" method="get" template="${siteConfig.siteUrl}/?q={searchTerms}" />
  <Query role="example" searchTerms="Ollama" />
</OpenSearchDescription>
`;
  return new Response(xml, {
    status: 200,
    headers: { 'Content-Type': 'application/opensearchdescription+xml; charset=utf-8' },
  });
};
