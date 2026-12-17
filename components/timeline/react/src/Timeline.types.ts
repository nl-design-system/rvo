/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

export interface ITimelineProps extends HTMLAttributes<HTMLOListElement> {
  children?: ReactNode;
  previousUnknown?: boolean;
  nextUnknown?: boolean;
}

export interface ITimelineStepLink {
  href: string;
  label: string;
}

export interface ITimelineStepProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  title: ReactNode;
  state?: 'default' | 'active' | 'completed';
  substep?: boolean;
  date?: ReactNode;
  dateTime?: string;
  description?: ReactNode;
  alert?: ReactNode;
  link?: ITimelineStepLink;
  statusLabel?: string;
  children?: ReactNode;
}
