/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 *
 * Compares the pages of the Docusaurus build with the pages of the Astro build, based on their
 * sitemaps. Shows which pages still have to be migrated before Astro can replace Docusaurus.
 *
 *   pnpm --filter @nl-rvo/docusaurus build && pnpm --filter @nl-rvo/astro build
 *   pnpm --filter @nl-rvo/astro test:parity            Report only.
 *   pnpm --filter @nl-rvo/astro test:parity --strict   Exit with code 1 when pages are missing.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DOCUSAURUS_SITEMAP = fileURLToPath(new URL('../../docusaurus/build/sitemap.xml', import.meta.url));
const ASTRO_SITEMAP = fileURLToPath(new URL('../dist/sitemap.xml', import.meta.url));

// Pages that Astro does not have to build: the temporary overview page of the shadow site.
const IGNORE = new Set(['']);

/** Reads a sitemap and returns the URL paths relative to the base URL, without trailing slash. */
const readPaths = (file, base) => {
  if (!existsSync(file)) {
    console.error(`Sitemap not found: ${file}. Build the site first.`);
    process.exit(2);
  }
  const xml = readFileSync(file, 'utf8');
  return new Set(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map(([, loc]) => new URL(loc).pathname)
      .map((path) => (path.startsWith(base) ? path.slice(base.length) : path))
      .map((path) => path.replace(/^\/+|\/+$/g, ''))
      .filter((path) => !IGNORE.has(path)),
  );
};

const docusaurus = readPaths(DOCUSAURUS_SITEMAP, process.env.DOCUSAURUS_BASE_URL ?? '/rvo/docs/');
const astro = readPaths(ASTRO_SITEMAP, process.env.ASTRO_BASE_URL ?? '/rvo/docs-next/');

const missing = [...docusaurus].filter((path) => !astro.has(path)).sort();
const extra = [...astro].filter((path) => !docusaurus.has(path)).sort();
const done = docusaurus.size - missing.length;
const percentage = docusaurus.size ? Math.round((done / docusaurus.size) * 100) : 0;

console.log(`Astro has ${done} of ${docusaurus.size} Docusaurus pages (${percentage}%).`);

// Group missing pages by section, so the report stays readable.
const sections = Object.groupBy(missing, (path) => path.split('/')[0] || '(home)');
if (missing.length) {
  console.log('\nMissing in Astro:');
  for (const [section, paths] of Object.entries(sections)) {
    console.log(`  ${section} (${paths.length})`);
    paths.forEach((path) => console.log(`    /${path}`));
  }
}

if (extra.length) {
  console.log('\nOnly in Astro (check the URL):');
  extra.forEach((path) => console.log(`  /${path}`));
}

if (process.argv.includes('--strict') && (missing.length || extra.length)) {
  process.exit(1);
}
