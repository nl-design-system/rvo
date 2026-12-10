/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { SOURCES } from './config/sources';
import { docusaurusLoader } from './lib/docusaurus-loader';

/**
 * The Docusaurus frontmatter that the site uses. Unknown keys are kept, so pages with extra
 * Docusaurus options still build.
 */
const frontmatter = z.looseObject({
  title: z.string(),
  id: z.string().optional(),
  slug: z.string().optional(),
  description: z.string().optional(),
  sidebar_label: z.string().optional(),
  sidebar_position: z.number().optional(),
  sidebar_anchors: z.array(z.object({ anchor: z.string(), label: z.string() })).optional(),
  hide_title: z.boolean().optional(),
  hide_table_of_contents: z.boolean().optional(),
  hide_from_sidebar: z.boolean().optional(),
  storybook: z.string().optional(),
  figma: z.string().optional(),
  /** Docusaurus: only built in development. */
  draft: z.boolean().optional(),
  /** Docusaurus: built, but not in the sitemap or sidebar, and not indexed by search engines. */
  unlisted: z.boolean().optional(),
  /** Set by the loader: the content starts with its own `# Heading`. */
  hasOwnH1: z.boolean(),
});

const collection = (base: string) => defineCollection({ loader: docusaurusLoader(base), schema: frontmatter });

export const collections = {
  docs: collection(SOURCES.docs.base),
  componenten: collection(SOURCES.componenten.base),
  voorbeelden: collection(SOURCES.voorbeelden.base),
};
