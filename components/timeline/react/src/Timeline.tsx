/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import clsx from 'clsx';
import React from 'react';
import '@nl-rvo/css-timeline/timeline.css';
import { ITimelineProps } from './Timeline.types';

export const Timeline: React.FC<ITimelineProps> = ({
  children,
  isStartUncertain,
  isEndUncertain,
  className,
  ...rootElementProps
}) => (
  <ol className={clsx('rvo-timeline', className)} {...rootElementProps}>
    {isStartUncertain && (
      <li className="rvo-timeline__extension rvo-timeline__extension--previous" aria-hidden="true" />
    )}
    {children}
    {isEndUncertain && <li className="rvo-timeline__extension rvo-timeline__extension--next" aria-hidden="true" />}
  </ol>
);

export default Timeline;
