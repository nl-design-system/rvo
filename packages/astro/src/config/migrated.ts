/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */

/**
 * Pages that Astro builds during the shadow run, as URL path without base URL.
 *
 * Links to every other page point to Docusaurus. Add a page here once it renders correctly in Astro.
 * When this list covers every page in `scripts/parity.mjs`, remove the list and build everything.
 */
export const MIGRATED_PATHS: readonly string[] = [
  'over-roos/introductie',
  'componenten/button',
  'voorbeelden/templates/basispagina',
];

/** Set `ASTRO_BUILD_ALL=true` to build every page, for example to find out which pages do not compile yet. */
export const BUILD_ALL = process.env.ASTRO_BUILD_ALL === 'true';

export const isMigrated = (path: string): boolean => BUILD_ALL || MIGRATED_PATHS.includes(path);
