/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { IMenuBarItem } from '@nl-rvo/component-library-react';
// Reuse the Docusaurus navigation, so the menu is maintained in one place during the shadow run.
import navigationConfig from '../../../docusaurus/config/navigationConfig';
import { BASE_URL, docsHref } from '../config/site';

interface INavbarItem {
  label?: string;
  docId?: string;
  to?: string;
  href?: string;
  position?: 'left' | 'right';
}

const firstSegment = (path: string): string => path.replace(/^\/+/, '').split('/')[0] ?? '';

/**
 * MenuBar items for the current page. An item is active when the page is in the same section,
 * for example `componenten/button` for the item "Componenten".
 */
export const getMenuItems = (currentPath: string): IMenuBarItem[] =>
  (navigationConfig.navbar.items as INavbarItem[]).map((item, index) => {
    const target = item.docId ?? item.to;
    // The "Home" item has an absolute Docusaurus URL: point it to the home page of this site.
    const link = target ? docsHref(target) : index === 0 ? BASE_URL : (item.href ?? '#');
    const section = target ? firstSegment(target) : '';
    return {
      label: item.label ?? '',
      link,
      align: item.position === 'right' ? 'right' : 'left',
      useIcons: false,
      linkColor: 'lintblauw',
      active: section !== '' && firstSegment(currentPath) === section,
    };
  });
