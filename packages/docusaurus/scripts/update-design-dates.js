/**
 * Keeps config/design-dates.json up to date. The design overview page (/design) sorts on these dates.
 * The dates are stored in the repository because CI and Vercel clone without git history, so the
 * dates cannot be read from git at build time.
 *
 *   node scripts/update-design-dates.js            Pre-commit: sets staged designs and folders to now.
 *   node scripts/update-design-dates.js --history  Rebuilds all dates from the git history (needs a full clone).
 */
const { execFileSync } = require('child_process');
const path = require('path');
const { DATES_FILE, DEMOPAGES_DIR, discoverGroups, readDates, writeDates } = require('../plugins/design-pages-lib');

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const repoRoot = git(['rev-parse', '--show-toplevel'], DEMOPAGES_DIR);
const groups = discoverGroups();
const dates = readDates();

const commitDate = (paths) => {
  const files = paths.filter(Boolean).map((p) => path.relative(repoRoot, p));
  return git(['log', '-1', '--format=%cI', '--', ...files], repoRoot);
};

// Drop entries of designs and folders that no longer exist
const knownIds = new Set(groups.flatMap((group) => group.pages.map((page) => page.id)));
const knownKeys = new Set(groups.map((group) => group.key));
for (const id of Object.keys(dates.designs)) if (!knownIds.has(id)) delete dates.designs[id];
for (const key of Object.keys(dates.folders)) if (!knownKeys.has(key)) delete dates.folders[key];

if (process.argv.includes('--history')) {
  if (git(['rev-parse', '--is-shallow-repository'], repoRoot) === 'true') {
    console.error('This clone is shallow. Run `git fetch --unshallow` first.');
    process.exit(1);
  }
  for (const group of groups) {
    dates.folders[group.key] = commitDate([group.groupDir]);
    for (const page of group.pages) dates.designs[page.id] = commitDate([page.storyFile, page.componentFile]);
  }
} else {
  const now = new Date().toISOString();
  const staged = git(['diff', '--cached', '--name-only', '--diff-filter=ACMR'], repoRoot)
    .split('\n')
    .filter(Boolean)
    .map((file) => path.resolve(repoRoot, file));

  for (const group of groups) {
    const prefix = group.groupDir + path.sep;
    if (staged.some((file) => file.startsWith(prefix))) dates.folders[group.key] = now;
    for (const page of group.pages) {
      if (staged.includes(page.storyFile) || (page.componentFile && staged.includes(page.componentFile))) {
        dates.designs[page.id] = now;
      }
      // A new design that is not staged itself still needs a date
      dates.designs[page.id] = dates.designs[page.id] || commitDate([page.storyFile, page.componentFile]) || now;
    }
    dates.folders[group.key] = dates.folders[group.key] || commitDate([group.groupDir]) || now;
  }
}

if (writeDates(dates) && !process.argv.includes('--history')) {
  git(['add', DATES_FILE], repoRoot);
  console.log('Updated design dates');
}
