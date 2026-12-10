/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { parseFrontmatter } from '@astrojs/markdown-remark';
import type { Loader } from 'astro/loaders';
import { globSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT_PATTERN } from '../config/sources';

/**
 * Content loader for the Docusaurus MDX files. It only reads the frontmatter: the MDX is compiled
 * by `@mdx-js/rollup` with the React JSX runtime (see `astro.config.ts`), not by `@astrojs/mdx`.
 *
 * The id is the path relative to `base` without extension, for example `over-roos/introduction.docusaurus`.
 * `filePath` is relative to the project root (`packages/astro`), like the built-in glob loader.
 */
export const docusaurusLoader = (base: string): Loader => ({
  name: 'docusaurus-mdx-loader',
  load: async ({ config, store, parseData, generateDigest, watcher }) => {
    const root = fileURLToPath(config.root);
    const baseDir = resolve(root, base);

    const sync = async (file: string) => {
      const source = readFileSync(file, 'utf8');
      const { frontmatter, content } = parseFrontmatter(source);
      const id = relative(baseDir, file).replace(/\.mdx?$/, '');
      const data = await parseData({ id, data: { ...frontmatter, hasOwnH1: /^#\s/m.test(content) } });
      store.set({ id, data, filePath: relative(root, file), digest: generateDigest(source) });
    };

    store.clear();
    const files = globSync(CONTENT_PATTERN, {
      cwd: baseDir,
      exclude: (path) => String(path).split(/[\\/]/).includes('node_modules'),
    });
    await Promise.all(files.map((file) => sync(join(baseDir, file))));

    // Reload frontmatter in `astro dev` when a file changes.
    watcher?.add(baseDir);
    watcher?.on('change', (file) => file.startsWith(baseDir) && /\.docusaurus\.mdx?$/.test(file) && sync(file));
  },
});
