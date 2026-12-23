/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */

/**
 * The content sources, mirrored from the three `@docusaurus/plugin-content-docs` instances in
 * `packages/docusaurus/docusaurus.config.ts`. Astro reads the same files as Docusaurus, so the
 * content is maintained in one place during the shadow run.
 */
export interface ISource {
  /** Folder with the MDX files, relative to `packages/astro`. */
  base: string;
  /** First URL segment, the same as `routeBasePath` in Docusaurus. */
  routeBase: string;
}

export const SOURCES = {
  docs: { base: '../docusaurus/pages', routeBase: '' },
  componenten: { base: '../docusaurus/docs', routeBase: 'componenten' },
  voorbeelden: { base: '../../documentation/pages/voorbeelden', routeBase: 'voorbeelden' },
} as const satisfies Record<string, ISource>;

export type SourceName = keyof typeof SOURCES;

export const SOURCE_NAMES = Object.keys(SOURCES) as SourceName[];

/**
 * Docusaurus only picks up `*.docusaurus.md(x)` files: the include/exclude pair in its config
 * excludes every file without `.docusaurus` in the name.
 */
export const CONTENT_PATTERN = '**/*.docusaurus.{md,mdx}';
