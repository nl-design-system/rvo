/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Link, List } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';

interface IComponentLinksProps {
  storybookUrl: string;
  figmaUrl: string;
}

/** Links below a component page, from the `storybook` and `figma` frontmatter. Same as `DocItem/Layout`. */
export const ComponentLinks = ({ storybookUrl, figmaUrl }: IComponentLinksProps): ReactElement => (
  <List type="unordered" bulletType="icon" bulletIcon="option-1">
    <Link href={storybookUrl} noUnderline target="_blank" rel="noopener noreferrer">
      Bekijk dit component in Storybook
    </Link>
    <Link href={figmaUrl} noUnderline target="_blank" rel="noopener noreferrer">
      Bekijk dit component in Figma
    </Link>
  </List>
);
