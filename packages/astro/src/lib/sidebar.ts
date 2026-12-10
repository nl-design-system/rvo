/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { docsHref } from '../config/site';
import type { IDoc } from './routes';

export interface ISidebarLink {
  type: 'link';
  label: string;
  href: string;
  active: boolean;
}

export interface ISidebarCategory {
  type: 'category';
  label: string;
  /** Categories with a link are pages with `sidebar_anchors`. */
  href?: string;
  active: boolean;
  items: SidebarItem[];
}

export type SidebarItem = ISidebarLink | ISidebarCategory;

interface ICategoryMeta {
  label?: string;
  position?: number;
}

const categoryFiles = import.meta.glob<ICategoryMeta>('../../../../documentation/pages/voorbeelden/*/_category_.json', {
  eager: true,
  import: 'default',
});

const getCategoryMeta = (dir: string): ICategoryMeta =>
  Object.entries(categoryFiles).find(([file]) => file.endsWith(`/voorbeelden/${dir}/_category_.json`))?.[1] ?? {};

// Same translations as `packages/docusaurus/config/sidebarItemsGenerator.ts`.
const TRANSLATIONS: Record<string, string> = {
  pages: "Pagina's",
  'ask-users-for': 'Gebruikers vragen om',
  'help-users-to': 'Gebruikers helpen om',
};

const toProperCase = (name: string): string => {
  if (TRANSLATIONS[name]) {
    return TRANSLATIONS[name];
  }
  const parsed = name.replace(/-/g, ' ');
  return parsed.charAt(0).toUpperCase() + parsed.slice(1);
};

const byPositionAndTitle = (a: IDoc, b: IDoc): number => {
  const posA = a.entry.data.sidebar_position ?? Infinity;
  const posB = b.entry.data.sidebar_position ?? Infinity;
  if (posA !== posB) {
    return posA - posB;
  }
  return a.entry.data.title.localeCompare(b.entry.data.title, 'nl');
};

const toItem = (doc: IDoc, current: IDoc): SidebarItem => {
  const { title, sidebar_label, sidebar_anchors } = doc.entry.data;
  const label = sidebar_label ?? title;
  const href = docsHref(doc.path);
  const active = doc.path === current.path;

  if (!sidebar_anchors) {
    return { type: 'link', label, href, active };
  }
  return {
    type: 'category',
    label,
    href,
    active,
    // Docusaurus only shows the anchors of the current page.
    items: active
      ? sidebar_anchors.map((a) => ({ type: 'link', label: a.label, href: `#${a.anchor}`, active: false }))
      : [],
  };
};

const findOrAddCategory = (items: SidebarItem[], label: string): ISidebarCategory => {
  let category = items.find((item): item is ISidebarCategory => item.type === 'category' && item.label === label);
  if (!category) {
    category = { type: 'category', label, active: false, items: [] };
    items.push(category);
  }
  return category;
};

/** `docs` source: one sidebar per top-level folder, subfolders become categories. */
const docsSidebar = (docs: IDoc[], current: IDoc): SidebarItem[] => {
  const section = current.dir.split('/')[0];
  const items: SidebarItem[] = [];

  docs
    .filter((doc) => doc.dir !== '.' && doc.dir.split('/')[0] === section && !doc.entry.data.hide_from_sidebar)
    .sort(byPositionAndTitle)
    .forEach((doc) => {
      const categories = doc.dir
        .split('/')
        .slice(1)
        .filter((name) => name !== 'docs');
      const target = categories.reduce<SidebarItem[]>(
        (list, name) => findOrAddCategory(list, toProperCase(name)).items,
        items,
      );
      target.push(toItem(doc, current));
    });

  return items;
};

/** `componenten` source: one flat list. */
const componentsSidebar = (docs: IDoc[], current: IDoc): SidebarItem[] =>
  docs
    .filter((doc) => !doc.entry.data.hide_from_sidebar)
    .sort(byPositionAndTitle)
    .map((doc) => toItem(doc, current));

/** `voorbeelden` source: one category per folder, labels and order from `_category_.json`. */
const voorbeeldenSidebar = (docs: IDoc[], current: IDoc): SidebarItem[] => {
  const groups = new Map<string, IDoc[]>();
  docs
    .filter((doc) => doc.dir !== '.' && !doc.entry.data.hide_from_sidebar)
    .sort(byPositionAndTitle)
    .forEach((doc) => groups.set(doc.dir, [...(groups.get(doc.dir) ?? []), doc]));

  return [...groups.entries()]
    .map(([dir, group]) => ({ meta: getCategoryMeta(dir), dir, group }))
    .sort((a, b) => (a.meta.position ?? Infinity) - (b.meta.position ?? Infinity))
    .map(({ meta, dir, group }) => ({
      type: 'category' as const,
      label: meta.label ?? toProperCase(dir),
      active: false,
      items: group.map((doc) => toItem(doc, current)),
    }));
};

/** Builds the sidebar of the current page, like the sidebar generators in `packages/docusaurus/config`. */
export const getSidebar = (allDocs: IDoc[], current: IDoc): SidebarItem[] => {
  const docs = allDocs.filter((doc) => doc.source === current.source && !doc.entry.data.unlisted);
  switch (current.source) {
    case 'componenten':
      return componentsSidebar(docs, current);
    case 'voorbeelden':
      return voorbeeldenSidebar(docs, current);
    default:
      return current.dir === '.' ? [] : docsSidebar(docs, current);
  }
};
