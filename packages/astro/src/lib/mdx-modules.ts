/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { ComponentType } from 'react';

type MdxModule = { default: ComponentType<{ components?: Record<string, unknown> }> };

/*
 * All Docusaurus MDX files, compiled to React components by `@mdx-js/rollup`.
 * The patterns must match `SOURCES` in `src/config/sources.ts` (import.meta.glob only accepts literals).
 */
const modules = import.meta.glob<MdxModule>([
  '../../../docusaurus/pages/**/*.docusaurus.{md,mdx}',
  '../../../docusaurus/docs/**/*.docusaurus.{md,mdx}',
  '../../../../documentation/pages/voorbeelden/**/*.docusaurus.{md,mdx}',
  '!**/node_modules/**',
]);

// Compare paths without leading `../`: the keys are relative to this file, `filePath` to the project root.
const normalize = (path: string): string => path.replace(/\\/g, '/').replace(/^(?:\.\.\/)+/, '');

const byPath = new Map(Object.entries(modules).map(([key, load]) => [normalize(key), load]));

/** Loads the compiled MDX of a content entry, based on its `filePath`. */
export const loadMdx = async (filePath: string): Promise<MdxModule['default']> => {
  const load = byPath.get(normalize(filePath));
  if (!load) {
    throw new Error(`No compiled MDX module for ${filePath}. Check the patterns in src/lib/mdx-modules.ts.`);
  }
  return (await load()).default;
};
