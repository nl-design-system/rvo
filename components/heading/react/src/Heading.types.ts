import React from 'react';
import { IconType } from '@nl-rvo/react-icon';

export interface IHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  noMargins?: boolean;
  fontWeightNormal?: boolean;
  className?: string;
  iconPlacement?: 'left' | 'right';
  icon?: IconType;
}
