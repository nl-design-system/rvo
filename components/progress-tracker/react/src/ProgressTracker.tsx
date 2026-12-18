/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import '@nl-rvo/css-progress-tracker/progress-tracker.css';
import clsx from 'clsx';
import React, { useEffect, useRef } from 'react';
import { Icon } from '@nl-rvo/react-icon';
import { IProgressTrackerProps, IProgressTrackerStepProps } from './ProgressTracker.types';
import ProgressTrackerStep, { getStepClassName } from './ProgressTrackerStep';

export const ProgressTracker: React.FC<IProgressTrackerProps> = ({
  children,
  steps,
  isCollapsible = false,
  isOpenByDefault = true,
  openMediaQuery,
  className,
  ...rootElementProps
}) => {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const stepPropsList: IProgressTrackerStepProps[] = children
    ? React.Children.map(children, (child) => (child as React.ReactElement<IProgressTrackerStepProps>).props) || []
    : steps || [];
  const [startStep, ...otherSteps] = stepPropsList;
  // Only a progress tracker that starts with a start step can collapse: the start step becomes the toggle
  const canCollapse = isCollapsible && startStep?.state === 'start';

  // Open the progress tracker when the media query matches and close it when it does not
  useEffect(() => {
    if (!canCollapse || !openMediaQuery) return undefined;
    const mediaQueryList = window.matchMedia(openMediaQuery);
    const updateOpen = () => {
      if (detailsRef.current) detailsRef.current.open = mediaQueryList.matches;
    };
    updateOpen();
    mediaQueryList.addEventListener('change', updateOpen);
    return () => mediaQueryList.removeEventListener('change', updateOpen);
  }, [canCollapse, openMediaQuery]);

  if (!canCollapse) {
    return (
      <div className={clsx('rvo-progress-tracker', className)} {...rootElementProps}>
        {stepPropsList.map((stepProps, index) => (
          <ProgressTrackerStep key={index} {...stepProps} />
        ))}
      </div>
    );
  }

  return (
    <details
      ref={detailsRef}
      open={isOpenByDefault}
      className={clsx('rvo-progress-tracker', 'rvo-progress-tracker--collapsible', className)}
      {...rootElementProps}
    >
      <summary className={clsx(getStepClassName(startStep), 'rvo-progress-tracker__toggle')}>
        {startStep.label}
        <Icon icon="delta-omlaag" size="md" color="hemelblauw" className="rvo-progress-tracker__toggle-icon--closed" />
        <Icon icon="delta-omhoog" size="md" color="hemelblauw" className="rvo-progress-tracker__toggle-icon--open" />
      </summary>
      {otherSteps.map((stepProps, index) => (
        <ProgressTrackerStep key={index} {...stepProps} />
      ))}
    </details>
  );
};

export default ProgressTracker;
