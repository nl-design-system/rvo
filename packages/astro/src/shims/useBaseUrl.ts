/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { docsHref } from '../config/site';

/**
 * Shim for `@docusaurus/useBaseUrl`, so MDX files keep working in both Docusaurus and Astro.
 * Absolute URLs stay as they are, documentation paths get the right base URL.
 */
export const useBaseUrl = (url: string): string => (/^[a-z]+:|^\/\/|^#/i.test(url) ? url : docsHref(url));

export const useBaseUrlUtils = () => ({ withBaseUrl: useBaseUrl });

// Docusaurus exports the hook as default export; MDX files import it that way.
// eslint-disable-next-line import/no-default-export
export default useBaseUrl;
