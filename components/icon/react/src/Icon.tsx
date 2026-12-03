/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
// @ts-ignore
import clsx from 'clsx';
import React from 'react';
import '@nl-rvo/css-icon/icon.css';
import { IIconProps } from './Icon.types';

export const iconColors = ['', 'hemelblauw', 'donkerblauw', 'wit', 'zwart', 'grijs-700', 'lintblauw'];

export const Icon: React.FC<IIconProps & React.HTMLAttributes<HTMLSpanElement>> = ({
  icon,
  size = 'md',
  color = 'hemelblauw',
  ariaLabel,
  className,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ariaLabel: _ariaLabel,
  ...rootElementProps
}: IIconProps) => {
  let iconName = icon as string;
  if (icon.indexOf(' > ') > -1) {
    iconName = icon.split(' > ')[1].replace(/ /g, '-').toLowerCase();
  }

  return (
    <span
      className={clsx(
        'utrecht-icon',
        'rvo-icon',
        size && `rvo-icon--${size}`,
        color && `rvo-icon--${color}`,
        icon && `rvo-icon-${iconName}`,
        className,
      )}
      aria-hidden={true}
      aria-label={ariaLabel}
      {...rootElementProps}
    ></span>
  );
};

export default Icon;
