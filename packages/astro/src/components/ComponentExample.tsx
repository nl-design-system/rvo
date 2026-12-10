/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { ReactElement, ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CopyButton } from './CopyButton';
import { PreviewLink } from './PreviewLink';
import { STORYBOOK_BASE_URL } from '../config/site';
import { formatHTML, highlightHTML } from '../lib/highlight';
import { uniqueId } from '../lib/unique-id';
import './ComponentExample.css';

interface IComponentExampleProps {
  children?: ReactNode;
  storyName?: string;
  args?: Record<string, unknown>;
  minHeight?: string | number;
}

/**
 * Astro version of `packages/docusaurus/src/components/ComponentExample`. MDX files import the
 * Docusaurus path; `astro.config.ts` points that import here.
 *
 * Differences with Docusaurus:
 * - the example HTML is formatted and highlighted at build time, not in the browser;
 * - the code block uses Shiki instead of Prism;
 * - the copy button is static HTML with a small script (`src/scripts/copy-button.ts`).
 */
export const ComponentExample = ({ children, storyName, args, minHeight }: IComponentExampleProps): ReactElement => {
  const html = formatHTML(renderToStaticMarkup(<>{children}</>));
  const codeId = uniqueId('component-example');

  const argsParam = args
    ? `&args=${Object.entries(args)
        .map(([key, value]) => `${key}:${encodeURIComponent(String(value))}`)
        .join(',')}`
    : '';
  const previewLink = storyName
    ? `${STORYBOOK_BASE_URL}/iframe.html?id=${storyName}&viewMode=story${argsParam}`
    : undefined;

  return (
    <div className="component-example">
      <div className="component-example__preview" style={minHeight ? { minHeight } : undefined}>
        {children}
      </div>

      <div className="component-example__info rvo-layout-row">
        <div className="component-example__expandable">
          <details className="rvo-expandable-content">
            <summary className="rvo-expandable-content__summary">Voorbeeld HTML</summary>
            <div className="rvo-expandable-content__details">
              <div
                className="component-example__code"
                id={codeId}
                dangerouslySetInnerHTML={{ __html: highlightHTML(html) }}
              />
              <CopyButton target={codeId} />
            </div>
          </details>
        </div>

        {previewLink && <PreviewLink className="component-example__open-link" href={previewLink} />}
      </div>
    </div>
  );
};

// MDX files import `@site/src/components/ComponentExample` as default export.
// eslint-disable-next-line import/no-default-export
export default ComponentExample;
