/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { Link } from '@nl-rvo/component-library-react';
import type { ReactElement } from 'react';
import type { SidebarItem } from '../lib/sidebar';

interface ISidebarProps {
  items: SidebarItem[];
}

const SidebarLink = ({ label, href, active }: { label: string; href: string; active: boolean }): ReactElement => (
  <Link
    href={href}
    noUnderline={true}
    color="zwart"
    weight={active ? 'bold' : 'normal'}
    aria-current={active ? 'page' : undefined}
  >
    {label}
  </Link>
);

const SidebarItems = ({ items }: ISidebarProps): ReactElement => (
  <ul className="rvo-ul rvo-ul--none rvo-ul--no-margin rvo-ul--no-padding rvo-layout-column rvo-layout-gap--sm roos-docs-sidebar__list">
    {items.map((item) => (
      <li key={`${item.type}-${item.label}`} className="roos-docs-sidebar__item">
        {item.type === 'link' && <SidebarLink {...item} />}
        {item.type === 'category' && (
          <>
            {item.href ? (
              <SidebarLink label={item.label} href={item.href} active={item.active} />
            ) : (
              // Docusaurus renders an h3 here, before the h1 of the page. A label is enough: the nav
              // landmark already groups the links, and the page keeps a correct heading structure.
              <span className="roos-docs-sidebar__category">{item.label}</span>
            )}
            {item.items.length > 0 && <SidebarItems items={item.items} />}
          </>
        )}
      </li>
    ))}
  </ul>
);

/** Sidebar navigation, static HTML. Replaces the swizzled `DocSidebar` and `DocSidebarItem` components. */
export const Sidebar = ({ items }: ISidebarProps): ReactElement | null =>
  items.length > 0 ? (
    <nav className="roos-docs-sidebar" aria-label="Menu">
      <SidebarItems items={items} />
    </nav>
  ) : null;
