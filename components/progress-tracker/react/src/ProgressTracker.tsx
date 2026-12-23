/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import '@nl-rvo/css-progress-tracker/progress-tracker.css';
import React, { useId } from 'react';
import { IProgressTrackerProps } from './ProgressTracker.types';
import ProgressTrackerStep from './ProgressTrackerStep';

export const ProgressTracker: React.FC<IProgressTrackerProps> = ({
  children,
  steps,
  statusLabels,
  title,
  ...rootElementProps
}) => {
  const titleId = useId();

  const list = (
    <ol className="rvo-progress-tracker" aria-labelledby={title ? titleId : undefined} {...rootElementProps}>
      {(children &&
        React.Children.map(children, (child, index) => (
          <ProgressTrackerStep key={index} statusLabels={statusLabels} {...(child as any).props} />
        ))) ||
        (steps &&
          steps.map((stepProps, index) => (
            <ProgressTrackerStep key={index} statusLabels={statusLabels} {...stepProps} />
          )))}
    </ol>
  );

  if (!title) {
    return list;
  }

  return (
    <div className="rvo-progress-tracker-wrapper">
      <span
        className="rvo-progress-tracker__title rvo-progress-tracker__step rvo-progress-tracker__step--md rvo-progress-tracker__step--start rvo-image-bg-progress-tracker-start-end-md--after rvo-progress-tracker__step--straight rvo-image-bg-progress-tracker-line-straight--before"
        id={titleId}
      >
        {title}
      </span>
      {list}
    </div>
  );
};

export default ProgressTracker;
