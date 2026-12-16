/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import clsx from 'clsx';
import React from 'react';
import { Link } from '@nl-rvo/react-link';
import '@nl-rvo/css-timeline/timeline.css';
import { ITimelineStepProps } from './Timeline.types';

/* The state is only shown visually, so it is also given as text for assistive technology. */
const getDefaultStatusLabel = (state: ITimelineStepProps['state'], substep?: boolean): string | undefined => {
  if (state === 'completed') return 'Voltooid:';
  if (state === 'active') return substep ? 'Huidige substap:' : 'Huidige stap:';
  return undefined;
};

export const TimelineStep: React.FC<ITimelineStepProps> = ({
  title,
  state = 'default',
  substep,
  date,
  dateTime,
  description,
  alert,
  link,
  statusLabel = getDefaultStatusLabel(state, substep),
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
    {...rootElementProps}
  >
    <div className="rvo-timeline__title">
      {statusLabel && <span className="rvo-timeline__status">{statusLabel} </span>}
      {/* One flex item for the whole title, so spaces and line breaks around inline elements are kept. */}
      <span className="rvo-timeline__title-text">{title}</span>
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
