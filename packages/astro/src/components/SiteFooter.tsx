/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Footer } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';

interface ISiteFooterProps {
  accessibilityUrl: string;
}

/** Same footer as the swizzled `Footer/Layout` in Docusaurus. */
export const SiteFooter = ({ accessibilityUrl }: ISiteFooterProps): ReactElement => (
  <Footer
    maxWidth="md"
    secondaryMenu={[
      { content: 'Contact', link: 'https://www.rvo.nl/onderwerpen/contact' },
      { content: 'Privacy', link: 'https://www.rvo.nl/onderwerpen/privacy' },
      { content: 'Cookies en anti-spam', link: 'https://www.rvo.nl/onderwerpen/cookies' },
      { content: 'Toegankelijkheid', link: accessibilityUrl },
      { content: 'Proclaimer', link: 'https://www.rvo.nl/onderwerpen/proclaimer' },
      { content: 'Kwetsbaarheid op website', link: 'https://www.rvo.nl/onderwerpen/kwetsbaarheid' },
    ]}
    payOff=""
  />
);
