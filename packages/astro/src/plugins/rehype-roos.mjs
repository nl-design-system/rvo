/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */

/**
 * Gives Markdown headings and links the ROOS classes, like the swizzled `Heading` and
 * `MDXComponents/A` in `packages/docusaurus/src/theme`.
 *
 * A rehype plugin also works for MDX files that are imported in another MDX file. A `components`
 * mapping only works for the outer file, because Astro has no MDX provider.
 *
 * JSX in MDX (`<Heading>`, `<a className="rvo-link">`) is not touched: it is not a hast `element`.
 *
 * @param {{ resolveHref: (path: string) => string }} options `resolveHref` turns a root-relative
 *   documentation link (`/componenten/button`) into a URL, like the base URL handling of Docusaurus.
 */
export function rehypeRoos({ resolveHref }) {
  const visit = (node) => {
    if (node.type === 'element') {
      const match = /^h([1-6])$/.exec(node.tagName);
      if (match) {
        const level = match[1];
        const gap = level === '1' || level === '2' ? 'rvo-heading--gap-sm' : 'rvo-heading--gap-xs';
        node.properties.className = [
          ...(node.properties.className ?? []),
          `utrecht-heading-${level}`,
          'rvo-heading',
          `rvo-heading--margin-${level}`,
          gap,
        ];
        node.children = [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['rvo-heading__content'] },
            children: node.children,
          },
        ];
      }

      if (node.tagName === 'a' && typeof node.properties.href === 'string') {
        node.properties.className = [...(node.properties.className ?? []), 'rvo-link'];
        // Docusaurus resolves root-relative links against its base URL.
        const href = node.properties.href;
        if (href.startsWith('/') && !href.startsWith('//')) {
          node.properties.href = resolveHref(href);
        }
      }
    }
    node.children?.forEach(visit);
  };

  return (tree) => visit(tree);
}
