/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { isMigrated } from './migrated';

/**
 * URLs per environment. This module has no Astro imports, so `astro.config.ts` can use it as well.
 *
 * | Environment    | Astro (shadow)      | Docusaurus                      | Storybook               |
 * | -------------- | ------------------- | ------------------------------- | ----------------------- |
 * | GitHub Pages   | `/rvo/docs-next/`   | `/rvo/docs/`                    | `/rvo`                  |
 * | Vercel         | `/docs-next/`       | `/docs/`                        | (root)                  |
 * | `astro dev`    | `/rvo/docs-next/`   | `http://localhost:3000/rvo/docs/` | `http://localhost:6006` |
 */
const isVercel = Boolean(process.env.VERCEL);
const isCI = Boolean(process.env.CI);

const withSlash = (url: string): string => (url.endsWith('/') ? url : `${url}/`);

export const getBaseUrl = (): string =>
  withSlash(process.env.ASTRO_BASE_URL ?? (isVercel ? '/docs-next/' : '/rvo/docs-next/'));

export const getDocusaurusBaseUrl = (isDev: boolean): string =>
  withSlash(
    process.env.DOCUSAURUS_BASE_URL ?? (isDev ? 'http://localhost:3000/rvo/docs/' : isVercel ? '/docs/' : '/rvo/docs/'),
  );

/** Same logic as `storybookIframeBase` in `packages/docusaurus/docusaurus.config.ts`. */
export const getStorybookBaseUrl = (isDev: boolean): string =>
  isVercel ? '' : isCI ? '/rvo' : isDev ? 'http://localhost:6006' : '/rvo';

const clean = (path: string): string =>
  path
    .split('/')
    .filter((part) => part && part !== '.')
    .join('/');

/**
 * Creates a function that links to a documentation page. Pages that are not migrated yet link to
 * Docusaurus, so the Astro site stays navigable during the shadow run.
 */
export const createDocsHref =
  ({ baseUrl, docusaurusBaseUrl }: { baseUrl: string; docusaurusBaseUrl: string }) =>
  (path: string): string => {
    const [pathname = '', hash] = path.split('#');
    const target = clean(pathname);
    const base = target === '' || isMigrated(target) ? baseUrl : docusaurusBaseUrl;
    return `${base}${target}${hash ? `#${hash}` : ''}`;
  };
