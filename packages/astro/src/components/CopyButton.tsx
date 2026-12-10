/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Button } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';

interface ICopyButtonProps {
  /** Id of the element whose text is copied. */
  target: string;
}

/**
 * Static ROOS button that copies the text of `target`. The behaviour lives in the script of
 * `ComponentExample.astro`, so the page needs no React in the browser.
 *
 * The status element is the visible feedback and the live region at the same time. It is placed
 * outside the button, because a live region inside a button is not reliably announced.
 */
export const CopyButton = ({ target }: ICopyButtonProps): ReactElement => (
  <span className="roos-docs-copy">
    <Button kind="secondary" type="button" {...{ command: '--copy', commandfor: target }}>
      Kopiëren
    </Button>
    <span className="roos-docs-copy__status" role="status"></span>
  </span>
);
