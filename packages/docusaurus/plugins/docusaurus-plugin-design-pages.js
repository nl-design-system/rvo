const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { DEMOPAGES_DIR, discoverGroups, readDates } = require('./design-pages-lib');

// Uncommitted work counts as modified as well, so local edits show up straight away during development.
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
    console.log(_error);
    return [];
  }
})();

const dirtyTime = (paths) => {
  const dirty = paths.filter(
    (p) => p && fs.existsSync(p) && dirtyFiles.some((d) => d === p || d.startsWith(p + path.sep)),
  );
  return Math.max(0, ...dirty.map((p) => fs.statSync(p).mtimeMs));
};

// Dates come from config/design-dates.json, which is kept up to date by the pre-commit hook.
// CI and Vercel clone without git history, so git cannot be used there.
const collectDesigns = () => {
  const dates = readDates();
  const groups = discoverGroups().map((group) => {
    const pages = group.pages.map((page) => ({
      id: page.id,
      label: page.label,
      description: page.description,
      customCss: page.customCss,
      modified: Math.max(
        new Date(dates.designs[page.id] || 0).getTime(),
        dirtyTime([page.storyFile, page.componentFile]),
      ),
    }));
    pages.sort((a, b) => b.modified - a.modified || a.label.localeCompare(b.label, 'nl'));
    return {
      title: group.title,
      category: group.category,
      // The whole folder counts, also helpers and shared files that are not a page themselves.
      modified: Math.max(
        new Date(dates.folders[group.key] || 0).getTime(),
        dirtyTime([group.groupDir]),
        pages[0].modified,
      ),
      pages,
    };
  });
  // The folder that changed most recently comes first, even if only one of its pages changed.
  groups.sort((a, b) => b.modified - a.modified || a.title.localeCompare(b.title, 'nl'));
  return groups.flatMap((group) =>
    group.pages.map((page) => ({
      id: page.id,
      label: page.label,
      description: page.description,
      modified: page.modified,
      tag: group.title,
      // A design with custom CSS is experimental, also when it is in the example folder.
      experimental: group.category === 'Experimenteel' || page.customCss,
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
