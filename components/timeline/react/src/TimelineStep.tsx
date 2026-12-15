/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import clsx from 'clsx';
import React from 'react';
import { Link } from '@nl-rvo/react-link';
import '@nl-rvo/css-timeline/timeline.css';
import { ITimelineStepProps } from './Timeline.types';

export const TimelineStep: React.FC<ITimelineStepProps> = ({
  title,
  state = 'default',
  substep,
  date,
  dateTime,
  description,
  alert,
  link,
  statusLabel,
  className,
  children,
  ...rootElementProps
}) => (
  <li
    className={clsx(
      'rvo-timeline__step',
      state !== 'default' && `rvo-timeline__step--${state}`,
      substep && 'rvo-timeline__step--substep',
      className,
    )}
    aria-current={state === 'active' ? 'step' : undefined}
    {...rootElementProps}
  >
    <div className="rvo-timeline__title">
      {statusLabel && <span className="rvo-timeline__status">{statusLabel} </span>}
      {title}
    </div>
    {date && <div className="rvo-timeline__date">{dateTime ? <time dateTime={dateTime}>{date}</time> : date}</div>}
    {description && <div className="rvo-timeline__description">{description}</div>}
    {alert && <div className="rvo-timeline__alert">{alert}</div>}
    {link && (
      <div className="rvo-timeline__link">
        <Link href={link.href}>{link.label}</Link>
      </div>
    )}
    {children}
  </li>
);

export default TimelineStep;
