/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { createDocsHref, getDocusaurusBaseUrl, getStorybookBaseUrl } from './urls';

const isDev = import.meta.env.DEV;

/** Base URL of this site, for example `/rvo/docs-next/`. Always ends with a slash. */
export const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const DOCUSAURUS_BASE_URL = getDocusaurusBaseUrl(isDev);

export const STORYBOOK_BASE_URL = getStorybookBaseUrl(isDev);

/** Link to a documentation page, see `createDocsHref`. */
export const docsHref = createDocsHref({ baseUrl: BASE_URL, docusaurusBaseUrl: DOCUSAURUS_BASE_URL });

export const DEFAULT_FIGMA_URL =
  'https://www.figma.com/design/Sj6myBL1Fvot5M1qGxzvEo/ROOS--RVO-Design-System-?node-id=484-13305';

export const SITE_TITLE = 'ROOS Design System';

export const LOGO_LINK_TITLE = 'Ga naar de homepage van ROOS';
