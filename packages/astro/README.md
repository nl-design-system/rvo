<!-- @license CC-BY-4.0 -->

# ROOS documentation in Astro (proof of concept)

This package builds the ROOS documentation with [Astro](https://astro.build/). It runs next to Docusaurus ("shadow run") on `/rvo/docs-next/` until it can replace Docusaurus on `/rvo/docs/`. The pages have `noindex` until then.

Astro reads the same MDX files as Docusaurus. Content is maintained in one place: do not copy MDX files into this package.

## Commands

```bash
pnpm docs:astro                                   # Development server on http://localhost:4321/rvo/docs-next/, builds every page
pnpm --filter @nl-rvo/astro build                 # Build the migrated pages to dist/
ASTRO_BUILD_ALL=true pnpm --filter @nl-rvo/astro build   # Build every page, also the ones not migrated yet
pnpm --filter @nl-rvo/astro test:parity           # Compare the pages with the Docusaurus build
pnpm --filter @nl-rvo/astro typecheck             # astro check
```

`test:parity` needs both builds. It compares `packages/docusaurus/build/sitemap.xml` with `dist/sitemap.xml`.

## How it works

| Part                                                             | File                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------- |
| Content sources, the same as the three Docusaurus docs plugins   | `src/config/sources.ts`                                 |
| Frontmatter of the MDX files (content collections)               | `src/content.config.ts`, `src/lib/docusaurus-loader.ts` |
| Docusaurus URLs (`slug`, `id`, folder)                           | `src/lib/routes.ts`                                     |
| Sidebars, the same rules as the Docusaurus sidebar generators    | `src/lib/sidebar.ts`                                    |
| Menu, read from `packages/docusaurus/config/navigationConfig.ts` | `src/lib/navigation.ts`                                 |
| Page frame: skip link, header, menu, footer                      | `src/layouts/BaseLayout.astro`                          |
| Documentation page                                               | `src/pages/[...slug].astro`                             |
| Designs of the `/design` page, from the Docusaurus plugin        | `src/lib/designs.ts`                                    |
| URLs per environment (GitHub Pages, Vercel, development)         | `src/config/urls.ts`                                    |
| Pages that are migrated                                          | `src/config/migrated.ts`                                |

### MDX is rendered with React, not with `@astrojs/mdx`

The MDX files use React components the way Docusaurus does: JSX in props (`actionGroup={<ActionGroup />}`), compound components and hooks. `@astrojs/mdx` compiles JSX for Astro and passes pre-rendered HTML as children to React components, which breaks these pages.

`astro.config.ts` therefore compiles MDX with `@mdx-js/rollup` and the React JSX runtime. `src/components/MdxContent.tsx` renders each page as one React tree with an `MDXProvider`, like Docusaurus. Astro renders that tree to static HTML: the content ships no JavaScript.

### Docusaurus imports in MDX

`astro.config.ts` points Docusaurus imports to Astro versions with Vite aliases:

| Import in MDX                                                    | Astro version                         |
| ---------------------------------------------------------------- | ------------------------------------- |
| `@site/src/components/ComponentExample` and relative paths to it | `src/components/ComponentExample.tsx` |
| `@docusaurus/useBaseUrl`                                         | `src/shims/useBaseUrl.ts`             |
| `@docusaurus/useDocusaurusContext`                               | `src/shims/useDocusaurusContext.ts`   |

Add a shim when an MDX file imports another Docusaurus module.

## Migrate a page

1. Build every page: `ASTRO_BUILD_ALL=true pnpm --filter @nl-rvo/astro build`.
2. Open the page on `/rvo/docs-next/<path>` and compare it with `/rvo/docs/<path>`.
3. Check the heading structure, links, component examples and the sidebar.
4. Add the path to `MIGRATED_PATHS` in `src/config/migrated.ts`.

Links to pages that are not in `MIGRATED_PATHS` point to Docusaurus, so the shadow site stays navigable.

## Not migrated yet

- The blog and `/preview`. The home page (`src/pages/index.astro`) and `/design` (`src/pages/design.astro`) are migrated from the React pages in `packages/docusaurus/src/pages`.
- Table of contents (`hide_table_of_contents: false`).
- The Prism theme `rvoLightTheme`: code blocks use the Shiki theme `github-light`.
- Interactive component previews: React components render as static HTML. Components with state (for example Tabs or Dialog) do not respond to clicks.
- Piwik statistics: left out on purpose during the shadow run.

## Out of scope

- `/figma-sync`: this page is not migrated and is ignored in the parity check.
