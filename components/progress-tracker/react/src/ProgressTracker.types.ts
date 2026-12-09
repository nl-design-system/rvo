import React, { ReactNode } from 'react';
import { ILinkProps } from '@nl-rvo/react-link';

export interface IProgressTrackerProps extends React.HTMLAttributes<HTMLOListElement> {
  children?: ReactNode | undefined;
  steps?: IProgressTrackerStepProps[];
}

export interface IProgressTrackerStepProps {
  state: 'start' | 'incomplete' | 'doing' | 'completed' | 'disabled' | 'end';
  line: 'none' | 'straight' | 'substep-start' | 'substep-end';
  size: 'sm' | 'md';
  label: string;
  /** Overrides the status text that screen readers announce after the label. */
  statusLabel?: string;
  link?: string;
  onClick?: ILinkProps['onClick'];
}
