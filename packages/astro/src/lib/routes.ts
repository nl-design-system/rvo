/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import { type CollectionEntry, getCollection } from 'astro:content';
import { SOURCE_NAMES, SOURCES, type SourceName } from '../config/sources';

export type DocEntry = CollectionEntry<SourceName>;

export interface IDoc {
  source: SourceName;
  entry: DocEntry;
  /** Folder of the file, relative to the source. `.` for the root. */
  dir: string;
  /** URL path without base URL and without leading or trailing slash, for example `componenten/button`. */
  path: string;
}

const join = (...parts: string[]): string =>
  parts
    .flatMap((part) => part.split('/'))
    .filter((part) => part && part !== '.')
    .join('/');

/**
 * Reproduces the Docusaurus URL of a doc:
 * - `slug: /button` is relative to the route base;
 * - `slug: introductie` is relative to the folder of the file;
 * - without slug, the URL is the folder plus the `id` frontmatter or the file name (including `.docusaurus`).
 */
export const getDocPath = (source: SourceName, entry: DocEntry): string => {
  const { routeBase } = SOURCES[source];
  const segments = entry.id.split('/');
  const fileId = segments.pop() ?? '';
  const dir = segments.join('/');
  const { slug, id } = entry.data;

  if (slug?.startsWith('/')) {
    return join(routeBase, slug);
  }
  return join(routeBase, dir, slug ?? id ?? fileId);
};

/** All docs, without `draft` docs in production builds (same as Docusaurus). */
export const getDocs = async (): Promise<IDoc[]> => {
  const docs = await Promise.all(
    SOURCE_NAMES.map(async (source) =>
      (await getCollection(source, (entry) => import.meta.env.DEV || !entry.data.draft)).map((entry) => {
        const segments = entry.id.split('/');
        segments.pop();
        return { source, entry, dir: segments.join('/') || '.', path: getDocPath(source, entry) };
      }),
    ),
  );
  return docs.flat();
};
