const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const DEMOPAGES_DIR = path.resolve(__dirname, '../../storybook/documentation/demopages');
const CATEGORIES = [
  { folder: 'experimenteel', label: 'Experimenteel' },
  { folder: 'voorbeelden', label: 'Voorbeeld' },
];

// Mirrors Storybook's id generation: startCase(exportName) -> sanitize.
const sanitize = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
const storyIdFromExport = (exportName) => sanitize(exportName.replace(/([a-z0-9])([A-Z])/g, '$1 $2'));

const gitDate = (paths) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
      cwd: DEMOPAGES_DIR,
      encoding: 'utf8',
    }).trim();
    return out ? new Date(out).getTime() : 0;
  } catch (_error) {
    return 0;
  }
};

// Uncommitted work counts as modified as well, so local edits show up straight away.
const dirtyFiles = (() => {
  try {
    const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: DEMOPAGES_DIR, encoding: 'utf8' }).trim();
    return execFileSync('git', ['status', '--porcelain', '-uall', '--', DEMOPAGES_DIR], {
      cwd: root,
      encoding: 'utf8',
    })
      .split('\n')
      .filter(Boolean)
      .map((line) => path.resolve(root, line.slice(3).replace(/^"|"$/g, '')));
  } catch (_error) {
    return [];
  }
})();

const lastModified = (paths) => {
  const existing = paths.filter((p) => fs.existsSync(p));
  const dirty = existing.filter((p) => dirtyFiles.some((d) => d === p || d.startsWith(p + path.sep)));
  const dirtyTimes = dirty.map((p) => fs.statSync(p).mtimeMs);
  const fallback = gitDate(existing) || Math.max(0, ...existing.map((p) => fs.statSync(p).mtimeMs));
  return Math.max(fallback, ...dirtyTimes);
};

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const collectDesigns = () => {
  const groups = [];
  for (const { folder, label } of CATEGORIES) {
    const categoryDir = path.join(DEMOPAGES_DIR, folder);
    if (!fs.existsSync(categoryDir)) continue;
    for (const entry of fs.readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const groupDir = path.join(categoryDir, entry.name);
      const pages = [];
      for (const file of walk(groupDir).filter((f) => f.endsWith('.stories.tsx'))) {
        const source = fs.readFileSync(file, 'utf8');
        const titleMatch = source.match(/^\s*title:\s*(["'`])(.+?)\1/m);
        const exportMatch = source.match(/^export const (\w+)/m);
        const title = titleMatch && titleMatch[2];
        const exportName = exportMatch && exportMatch[1];
        if (!title || !exportName) continue;
        const segments = title.split('/');
        const componentFile = file.replace(/\.stories\.tsx$/, '.tsx');
        pages.push({
          id: `${sanitize(title)}--${storyIdFromExport(exportName)}`,
          label: segments.slice(3).join(' / ') || segments[segments.length - 1],
          groupTitle: segments[2] || entry.name,
          modified: lastModified([file, componentFile]),
        });
      }
      if (!pages.length) continue;
      pages.sort((a, b) => b.modified - a.modified || a.label.localeCompare(b.label, 'nl'));
      groups.push({
        key: `${folder}/${entry.name}`,
        title: pages[0].groupTitle,
        category: label,
        // The whole folder counts, also helpers and shared files that are not a page themselves.
        modified: Math.max(lastModified([groupDir]), pages[0].modified),
        pages,
      });
    }
  }
  // The folder that changed most recently comes first, even if only one of its pages changed.
  groups.sort((a, b) => b.modified - a.modified || a.title.localeCompare(b.title, 'nl'));
  return groups.flatMap((group) =>
    group.pages.map((page) => ({
      id: page.id,
      label: page.label,
      modified: page.modified,
      tag: group.title,
      experimental: group.category === 'Experimenteel',
    })),
  );
};

module.exports = function () {
  return {
    name: 'docusaurus-plugin-design-pages',
    getPathsToWatch() {
      return [`${DEMOPAGES_DIR}/{experimenteel,voorbeelden}/**/*.tsx`];
    },
    async loadContent() {
      return collectDesigns();
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
