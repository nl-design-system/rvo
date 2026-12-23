/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Logo } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';

interface ISiteHeaderProps {
  homeUrl: string;
  linkTitle: string;
}

/** Header with the ROOS logo. Same markup as the swizzled `Navbar/Layout` in Docusaurus. */
export const SiteHeader = ({ homeUrl, linkTitle }: ISiteHeaderProps): ReactElement => (
  <header className="rvo-header">
    <div className="rvo-header__logo-wrapper">
      <Logo className="rvo-header__logo-img" link={homeUrl} linkTitle={linkTitle} />
    </div>
  </header>
);
