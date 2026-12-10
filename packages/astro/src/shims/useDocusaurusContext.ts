/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { BASE_URL, LOGO_LINK_TITLE, STORYBOOK_BASE_URL } from '../config/site';

/**
 * Shim for `@docusaurus/useDocusaurusContext`. Only the fields that the shared components read
 * (`StorybookLink`, `ComponentExample`) are available.
 */
export const useDocusaurusContext = () => ({
  siteConfig: {
    baseUrl: BASE_URL,
    customFields: {
      logoLinkTitle: LOGO_LINK_TITLE,
      storybookIframeBase: STORYBOOK_BASE_URL,
    },
  },
});

// Docusaurus exports the hook as default export; shared components import it that way.
// eslint-disable-next-line import/no-default-export
export default useDocusaurusContext;
