/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import react from '@astrojs/react';
import mdx from '@mdx-js/rollup';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { createDocsHref, getBaseUrl, getDocusaurusBaseUrl } from './src/config/urls';
import { rehypeRoos } from './src/plugins/rehype-roos.mjs';

const isDev = process.argv.includes('dev');
const baseUrl = getBaseUrl();
const resolveHref = createDocsHref({ baseUrl, docusaurusBaseUrl: getDocusaurusBaseUrl(isDev) });

const shim = (file: string) => fileURLToPath(new URL(`./src/shims/${file}`, import.meta.url));
const componentExample = fileURLToPath(new URL('./src/components/ComponentExample.tsx', import.meta.url));
const components = fileURLToPath(new URL('../../components', import.meta.url));

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://nl-design-system.github.io',
  base: baseUrl,
  // Docusaurus writes `componenten/button/index.html` and links without trailing slash.
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Reuse the Docusaurus static files (logo, favicon, images), so they stay on the same URLs.
  publicDir: '../docusaurus/static',
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    plugins: [
      /*
       * The MDX files are shared with Docusaurus and use React components the way Docusaurus does:
       * JSX in props, compound components, hooks. `@astrojs/mdx` compiles JSX for Astro and passes
       * pre-rendered HTML as children to React components, which breaks these pages. So compile MDX
       * with the React JSX runtime, like Docusaurus, and render each page as one React tree.
       */
      {
        enforce: 'pre',
        ...mdx({
          jsxImportSource: 'react',
          providerImportSource: '@mdx-js/react',
          remarkPlugins: [remarkFrontmatter, remarkGfm],
          rehypePlugins: [rehypeSlug, [rehypeRoos, { resolveHref }]],
        }),
      },
    ],
    resolve: {
      // MDX files outside this package import these packages too; resolve them from this package.
      dedupe: ['react', 'react-dom', '@mdx-js/react', '@nl-rvo/component-library-react'],
      // The MDX files are shared with Docusaurus. These aliases point Docusaurus imports to Astro versions.
      alias: [
        // Some component dependencies import CommonJS Babel helpers, which fail in `astro dev`.
        // Same fix as the Astro site of Gemeente Utrecht.
        { find: /^@babel\/runtime\/helpers\/(?!esm\/)(.*)$/, replacement: '@babel/runtime/helpers/esm/$1' },
        // Same alias as in the Docusaurus config, for example `@components/button/docs/intro.mdx`.
        { find: /^@components\//, replacement: `${components}/` },
        { find: '@docusaurus/useBaseUrl', replacement: shim('useBaseUrl.ts') },
        { find: '@docusaurus/useDocusaurusContext', replacement: shim('useDocusaurusContext.ts') },
        { find: /^@site\/src\/components\/ComponentExample$/, replacement: componentExample },
        // Relative imports, for example `../../../src/components/ComponentExample`.
        {
          find: /^(?:\.\.\/)+(?:packages\/docusaurus\/)?src\/components\/ComponentExample$/,
          replacement: componentExample,
        },
      ],
    },
  },
});
