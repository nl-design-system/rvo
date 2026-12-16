/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

export interface ITimelineProps extends HTMLAttributes<HTMLOListElement> {
  /** The steps of the timeline, as `TimelineStep` elements. */
  children?: ReactNode;
  /** Shows a dotted line before the first step: there are earlier steps that are not shown. */
  previousUnknown?: boolean;
  /** Shows a dotted line after the last step: there are later steps that are not shown. */
  nextUnknown?: boolean;
}

export interface ITimelineStepLink {
  href: string;
  label: string;
}

export interface ITimelineStepProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** Title of the step. */
  title: ReactNode;
  /** `completed` shows a check mark, `active` is the current step. */
  state?: 'default' | 'active' | 'completed';
  /** Shows a smaller indicator, for a step that belongs to the step above. */
  substep?: boolean;
  /** Date of the step, shown as text. */
  date?: ReactNode;
  /** Machine-readable date of the step, for example `2000-01-01`. */
  dateTime?: string;
  /** Short description of the step. */
  description?: ReactNode;
  /** Alert about the step, for example a `Tag` with the text "Actie nodig". */
  alert?: ReactNode;
  /** Link to more information about the step. */
  link?: ITimelineStepLink;
  /**
   * Text for assistive technology about the state, placed before the title.
   * Defaults to "Voltooid:" for `completed`, "Huidige stap:" for `active` and "Huidige substap:" for an active substep.
   * Pass an empty string to leave it out.
   */
  statusLabel?: string;
  /** Extra content, shown below the link. */
  children?: ReactNode;
}
