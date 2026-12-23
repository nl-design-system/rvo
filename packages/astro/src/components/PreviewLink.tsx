/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Link } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';

interface IPreviewLinkProps {
  href: string;
  className?: string;
}

/** "Bekijk" link of a component example. Opens the story in Storybook. */
export const PreviewLink = ({ href, className }: IPreviewLinkProps): ReactElement => (
  <Link
    className={className}
    href={href}
    noUnderline
    target="_blank"
    rel="noopener noreferrer"
    iconPlacement="right"
    icon="externe-link"
  >
    Bekijk
  </Link>
);
