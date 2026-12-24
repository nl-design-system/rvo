/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
// @ts-ignore
import clsx from 'clsx';
import React from 'react';
import parseContentMarkup from '../../../utils/parseContentMarkup';
import '@nl-rvo/css-max-width-layout/max-width-layout.css';
import { IMaxWidthLayoutProps } from './MaxWidthLayout.types';

export const MaxWidthLayout: React.FC<IMaxWidthLayoutProps & React.HTMLAttributes<HTMLDivElement>> = ({
  size = 'md',
  inlinePadding = 'none',
  centered = true,
  children,
  className,
  ...rootElementProps
}) => {
  return (
    <div
      className={clsx(
        'rvo-max-width-layout',
        `rvo-max-width-layout--${size}`,
        `rvo-max-width-layout-inline-padding--${inlinePadding}`,
        !centered && 'rvo-max-width-layout--uncentered',
        className,
      )}
      {...rootElementProps}
    >
      {parseContentMarkup(children)}
    </div>
  );
};

export default MaxWidthLayout;
