import React, { ReactNode } from 'react';
import { ILinkProps } from '@nl-rvo/react-link';

export interface IProgressTrackerProps extends React.HTMLAttributes<HTMLOListElement> {
  children?: ReactNode | undefined;
  steps?: IProgressTrackerStepProps[];
  statusLabels?: IProgressTrackerStatusLabels;
  /** Title of the tracker, rendered above the list and linked with aria-labelledby. */
  title?: string;
}

export type IProgressTrackerStatusLabels = Partial<Record<'completed' | 'incomplete' | 'doing', string>>;

export interface IProgressTrackerStepProps {
  state: 'start' | 'incomplete' | 'doing' | 'completed' | 'disabled' | 'end';
  line: 'none' | 'straight' | 'substep-start' | 'substep-end';
  size: 'sm' | 'md';
  label: string;
  statusLabel?: string;
  statusLabels?: IProgressTrackerStatusLabels;
  link?: string;
  onClick?: ILinkProps['onClick'];
}
