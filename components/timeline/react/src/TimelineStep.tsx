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

/*
 * ROOS formats the date, so every timeline shows it the same way, for example "1 januari 2000".
 * Only the calendar date of an ISO value such as `2000-01-01` or `2000-01-01T12:00` is used.
 * The date is formatted in UTC, so it does not shift a day in time zones west of UTC.
 */
const dateFormat = new Intl.DateTimeFormat('nl-NL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const formatDate = (dateTime: string): string | undefined => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateTime);
  if (!match) return undefined;
  const [, year, month, day] = match;
  return dateFormat.format(Date.UTC(Number(year), Number(month) - 1, Number(day)));
};

export const TimelineStep: React.FC<ITimelineStepProps> = ({
  title,
  state = 'default',
  substep,
  dateTime,
  description,
  alert,
  link,
  statusLabel = getDefaultStatusLabel(state, substep),
  className,
  children,
  ...rootElementProps
}) => {
  const formattedDate = dateTime ? formatDate(dateTime) : undefined;

  return (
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
        {title}
      </div>
      {formattedDate && (
        <div className="rvo-timeline__date">
          <time dateTime={dateTime}>{formattedDate}</time>
        </div>
      )}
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
};

export default TimelineStep;
