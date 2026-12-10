/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { APIRoute } from 'astro';
import { isMigrated } from '../config/migrated';
import { BASE_URL } from '../config/site';
import { getDocs } from '../lib/routes';

/**
 * Sitemap on the same URL as Docusaurus (`sitemap.xml`), with the same rules: no `unlisted` pages.
 * `scripts/parity.mjs` compares it with the Docusaurus sitemap.
 */
export const GET: APIRoute = async ({ site }) => {
  const docs = (await getDocs()).filter((doc) => !doc.entry.data.unlisted && isMigrated(doc.path));
  const urls = ['', ...docs.map((doc) => doc.path)]
    .map((path) => new URL(`${BASE_URL}${path}`, site).href)
    .map((loc) => `<url><loc>${loc}</loc><changefreq>weekly</changefreq><priority>0.5</priority></url>`)
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
