// The changelog of the published package, projects/ui-kit/CHANGELOG.md.
//
//   node tools/changelog.mjs check          the current version has a section
//   node tools/changelog.mjs notes [ver]    prints that section, for the GitHub release
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const kit = resolve(import.meta.dirname, '../projects/ui-kit');
const changelog = readFileSync(resolve(kit, 'CHANGELOG.md'), 'utf8');
const { version } = JSON.parse(readFileSync(resolve(kit, 'package.json'), 'utf8'));

/** The text under `## [version]` or `## version`, up to the next version. */
function section(wanted) {
  const lines = changelog.split(/\r?\n/);
  const start = lines.findIndex((line) => new RegExp(`^## \\[?${wanted.replace(/\./g, '\\.')}\\]?(\\s|$)`).test(line));
  if (start < 0) return undefined;
  const end = lines.findIndex((line, index) => index > start && /^## /.test(line));
  return lines
    .slice(start + 1, end < 0 ? undefined : end)
    .join('\n')
    .trim();
}

const [command = 'check', wanted = version] = process.argv.slice(2);
const notes = section(wanted);

if (command === 'notes') {
  if (!notes) throw new Error(`CHANGELOG.md has no section for ${wanted}.`);
  console.log(notes);
} else if (command === 'check') {
  if (version !== '0.0.0' && !notes) {
    console.error(`CHANGELOG.md has no section for ${version}, the version in package.json. Add "## [${version}] - date" with what changed.`);
    process.exit(1);
  }
  console.log(`Changelog has ${version}.`);
} else {
  throw new Error(`Unknown command "${command}". Use check or notes.`);
}
