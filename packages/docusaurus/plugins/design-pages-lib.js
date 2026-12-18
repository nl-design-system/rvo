const fs = require('fs');
const path = require('path');

const DEMOPAGES_DIR = path.resolve(__dirname, '../../storybook/documentation/demopages');
const DATES_FILE = path.resolve(__dirname, '../config/design-dates.json');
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

// The description is the docs description of the story meta: parameters.docs.description.component.
const findDescription = (source) => {
  const match = source.match(/description:\s*\{\s*component:\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/);
  return match ? match[2].replace(/\\(.)/g, '$1') : '';
};

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

// The component a story renders is the first relative import of the story file.
const findComponentFile = (storyFile, source) => {
  const match = source.match(/from\s+['"](\.\/[^'"]+)['"]/);
  const guesses = match ? [path.resolve(path.dirname(storyFile), match[1])] : [];
  guesses.push(storyFile.replace(/\.stories\.tsx$/, ''));
  for (const guess of guesses) {
    for (const candidate of [`${guess}.tsx`, `${guess}.ts`, path.join(guess, 'index.tsx')]) {
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
};

// Finds all designs (stories) in the experimental and example folders, grouped per folder.
const discoverGroups = () => {
  const groups = [];
  for (const { folder, label } of CATEGORIES) {
    const categoryDir = path.join(DEMOPAGES_DIR, folder);
    if (!fs.existsSync(categoryDir)) continue;
    for (const entry of fs.readdirSync(categoryDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const groupDir = path.join(categoryDir, entry.name);
      const pages = [];
      for (const storyFile of walk(groupDir).filter((f) => f.endsWith('.stories.tsx'))) {
        const source = fs.readFileSync(storyFile, 'utf8');
        const titleMatch = source.match(/^\s*title:\s*(["'`])(.+?)\1/m);
        const exportMatch = source.match(/^export const (\w+)/m);
        const title = titleMatch && titleMatch[2];
        const exportName = exportMatch && exportMatch[1];
        if (!title || !exportName) continue;
        const segments = title.split('/');
        pages.push({
          id: `${sanitize(title)}--${storyIdFromExport(exportName)}`,
          label: segments.slice(3).join(' / ') || segments[segments.length - 1],
          description: findDescription(source),
          groupTitle: segments[2] || entry.name,
          storyFile,
          componentFile: findComponentFile(storyFile, source),
        });
      }
      if (!pages.length) continue;
      groups.push({
        key: `${folder}/${entry.name}`,
        title: pages[0].groupTitle,
        category: label,
        groupDir,
        pages,
      });
    }
  }
  return groups;
};

const readDates = () => {
  try {
    const dates = JSON.parse(fs.readFileSync(DATES_FILE, 'utf8'));
    return { designs: dates.designs || {}, folders: dates.folders || {} };
  } catch (_error) {
    return { designs: {}, folders: {} };
  }
};

const sortKeys = (object) =>
  Object.fromEntries(Object.entries(object).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

const writeDates = ({ designs, folders }) => {
  const content = `${JSON.stringify({ designs: sortKeys(designs), folders: sortKeys(folders) }, null, 2)}\n`;
  const current = fs.existsSync(DATES_FILE) ? fs.readFileSync(DATES_FILE, 'utf8') : '';
  if (content === current) return false;
  fs.writeFileSync(DATES_FILE, content);
  return true;
};

module.exports = { DEMOPAGES_DIR, DATES_FILE, discoverGroups, readDates, writeDates };
