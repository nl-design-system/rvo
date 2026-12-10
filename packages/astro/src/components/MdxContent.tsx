/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import * as RVO from '@nl-rvo/component-library-react';
import { MDXProvider } from '@mdx-js/react';
import type { ComponentProps, ComponentType, ReactElement } from 'react';
import { ComponentExample } from './ComponentExample';

type MDXComponents = NonNullable<
  Exclude<ComponentProps<typeof MDXProvider>['components'], (...args: never) => unknown>
>;

/**
 * Components that Docusaurus provides to every MDX file without import (`src/theme/MDXComponents.js`).
 * The MDX provider also passes them to MDX files that are imported in another MDX file.
 */
const components: MDXComponents = {
  // The package also exports helpers such as `iconColors`: only take the components (PascalCase).
  ...(Object.fromEntries(Object.entries(RVO).filter(([name]) => /^[A-Z]/.test(name))) as MDXComponents),
  ComponentExample,
};

interface IMdxContentProps {
  Content: ComponentType;
}

/**
 * Renders a Docusaurus MDX file as one React tree, like Docusaurus does. React components in the
 * MDX then get real React children and props (compound components, JSX in props, hooks).
 * Astro renders it to static HTML: there is no React in the browser for the content.
 */
export const MdxContent = ({ Content }: IMdxContentProps): ReactElement => (
  <MDXProvider components={components}>
    <Content />
  </MDXProvider>
);
