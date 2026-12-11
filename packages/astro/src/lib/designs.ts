/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import process from 'node:process';

export interface IDesign {
  id: string;
  label: string;
  modified: number;
  tag: string;
  experimental: boolean;
}

interface IDesignPagesPlugin {
  loadContent: () => Promise<IDesign[]>;
}

/**
 * The designs of the `/design` page. Uses the Docusaurus plugin `docusaurus-plugin-design-pages`, so the
 * list and the modification dates stay the same on both sites. The plugin is CommonJS and has no Docusaurus imports.
 */
export const getDesigns = async (): Promise<IDesign[]> => {
  const require = createRequire(import.meta.url);
  const pluginPath = resolve(process.cwd(), '../docusaurus/plugins/docusaurus-plugin-design-pages.js');
  const createPlugin = require(pluginPath) as () => IDesignPagesPlugin;
  return createPlugin().loadContent();
};
