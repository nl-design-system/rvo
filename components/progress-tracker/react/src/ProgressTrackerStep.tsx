/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import clsx from 'clsx';
import React from 'react';
import { Link } from '@nl-rvo/react-link';
import '@nl-rvo/css-progress-tracker/progress-tracker.css';
import { IProgressTrackerStatusLabels, IProgressTrackerStepProps } from './ProgressTracker.types';

export const argTypes = {
  state: {
    options: ['start', 'incomplete', 'doing', 'completed', 'disabled', 'end'],
    control: { type: 'radio' },
  },
  line: {
    options: ['none', 'straight', 'substep-start', 'substep-end'],
    control: { type: 'radio' },
  },
  size: {
    options: ['small', 'medium'],
    mapping: { small: 'sm', medium: 'md' },
    control: { type: 'radio' },
  },
  label: {
    control: 'text',
  },
  link: {
    control: 'text',
  },
};

const defaultStatusLabels: Required<IProgressTrackerStatusLabels> = {
  completed: 'afgerond',
  incomplete: 'nog open',
  doing: 'huidige stap',
};

export const ProgressTrackerStep: React.FC<IProgressTrackerStepProps> = ({
  state,
  line,
  size,
  label,
  statusLabel,
  statusLabels,
  link,
  onClick,
}: IProgressTrackerStepProps) => {
  const labels = { ...defaultStatusLabels, ...statusLabels };
  const status =
    statusLabel ?? (state === 'completed' || state === 'incomplete' || state === 'doing' ? labels[state] : undefined);

  let labelMarkup: string | React.ReactNode = label;
  if (state === 'incomplete' || state === 'doing' || state === 'completed') {
    // The status is visually hidden text inside the link, so the visible label stays
    // the accessible name (WCAG 2.5.3 Label in Name) and no aria-label duplication is
    // needed. The current step is announced once via aria-current, not via extra text.
    const hiddenStatus = state === 'doing' ? undefined : status;
    labelMarkup = (
      <Link
        href={link}
        className="rvo-progress-tracker__step-link"
        noUnderline
        onClick={onClick}
        aria-current={state === 'doing' ? 'step' : undefined}
      >
        {hiddenStatus ? (
          <>
            {label}
            <span className="rvo-progress-tracker__step-status">{`, ${hiddenStatus}`}</span>
          </>
        ) : (
          label
        )}
      </Link>
    );
  }

  let stateImageCssClassname;
  switch (state) {
    case 'start':
    case 'end':
      stateImageCssClassname = 'start-end';
      break;
    case 'disabled':
      stateImageCssClassname = 'incomplete';
      break;
    default:
      stateImageCssClassname = state;
  }

  return (
    <li
      className={clsx(
        'rvo-progress-tracker__step',
        `rvo-progress-tracker__step--${line !== 'substep-start' ? size : 'md'}`,
        `rvo-progress-tracker__step--${state}`,
        `rvo-image-bg-progress-tracker-${stateImageCssClassname}-${line !== 'substep-start' ? size : 'md'}--after`,
        line !== 'none' && `rvo-progress-tracker__step--${line}`,
        line !== 'none' && `rvo-image-bg-progress-tracker-line-${line}--before`,
      )}
    >
      {labelMarkup}
    </li>
  );
};

export default ProgressTrackerStep;
