/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import clsx from 'clsx';
import React, { SyntheticEvent, useState } from 'react';
import parseContentMarkup from '../../../utils/parseContentMarkup';
import { Button } from '@nl-rvo/react-button';
import { StatusIcon } from '@nl-rvo/react-status-icon';
import '@nl-rvo/css-alert/alert.css';
import { IAlertProps } from './Alert.types';

export const Alert: React.FC<IAlertProps> = ({
  kind = 'info',
  heading,
  closable,
  padding = 'md',
  onClose,
  closeButtonLabel = 'Sluiten',
  children,
  maxWidth,
  ...rest
}: IAlertProps) => {
  // State to control the visibility of the alert
  const [isVisible, setIsVisible] = useState(true);

  // Function to handle the close event
  const handleClose = (event: SyntheticEvent<HTMLButtonElement>) => {
    setIsVisible(false);
    if (onClose) {
      onClose(event);
    }
  };

  // If the alert is not visible, return null to hide it
  if (!isVisible) return null;

  let iconMarkup;
  switch (kind) {
    case 'info':
      iconMarkup = StatusIcon({ type: 'info', size: 'xl' });
      break;
    case 'warning':
      iconMarkup = StatusIcon({ type: 'waarschuwing', size: 'xl' });
      break;
    case 'error':
      iconMarkup = StatusIcon({ type: 'foutmelding', size: 'xl' });
      break;
    case 'success':
      iconMarkup = StatusIcon({ type: 'bevestiging', size: 'xl' });
      break;
  }

  return (
    <div
      className={clsx(
        'rvo-alert',
        `rvo-alert--${kind}`,
        padding && `rvo-alert--padding-${padding}`,
        maxWidth && 'rvo-alert--layout',
      )}
      {...rest}
    >
      <div className={clsx('rvo-alert__container', maxWidth && `rvo-max-width-layout--${maxWidth}`)}>
        {iconMarkup}
        <div className="rvo-alert-text">
          {heading && heading !== '' && <strong>{heading}</strong>}
          <div>{parseContentMarkup(children)}</div>
        </div>
        {closable && (
          <Button
            kind="subtle"
            size="sm"
            icon="kruis"
            iconPlacement="left"
            className="rvo-button__close"
            onClick={handleClose}
          >
            {closeButtonLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Alert;
