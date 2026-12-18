// Bundle size budgets, from .size-limit.json. Each entry bundles what an app would import,
// with the kit's dependencies but without React, and compares its gzipped size to the limit.
// Run after `pnpm build`.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = resolve(import.meta.dirname, '..');
const kit = join(root, 'projects/ui-kit');
// Vite is a dependency of the kit, not of the repository root.
const { build } = await import(pathToFileURL(createRequire(join(kit, 'package.json')).resolve('vite')).href);

const parse = (limit) => {
  const [, number, unit] = /^([\d.]+)\s*(B|kB|KB|MB)$/i.exec(limit) ?? [];
  if (!number) throw new Error(`Unknown size "${limit}"`);
  return Number(number) * { b: 1, kb: 1000, mb: 1_000_000 }[unit.toLowerCase()];
};
const format = (bytes) => `${(bytes / 1000).toFixed(2)} kB`;

async function bundledSize(path, imports) {
  const dir = mkdtempSync(join(tmpdir(), 'ui-kit-size-'));
  try {
    const entry = join(dir, 'entry.js');
    const names = imports === '*' ? 'kit' : imports;
    writeFileSync(entry, `import ${imports === '*' ? '* as kit' : imports} from ${JSON.stringify(resolve(root, path))};\nconsole.log(${names === 'kit' ? 'kit' : `[${names.replace(/[{}]/g, '')}]`});\n`);
    const output = await build({
      configFile: false,
      logLevel: 'silent',
      root: dir,
      build: {
        write: false,
        minify: true,
        rollupOptions: { input: entry, external: [/^react($|\/)/, /^react-dom($|\/)/] },
      },
      resolve: { preserveSymlinks: false },
    });
    const chunks = (Array.isArray(output) ? output : [output]).flatMap((result) => result.output);
    return chunks.filter((chunk) => chunk.type === 'chunk').reduce((total, chunk) => total + gzipSync(chunk.code).length, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const budgets = JSON.parse(readFileSync(join(root, '.size-limit.json'), 'utf8'));
let failed = false;
for (const budget of budgets) {
  const size = budget.import ? await bundledSize(budget.path, budget.import) : gzipSync(readFileSync(resolve(root, budget.path))).length;
  const limit = parse(budget.limit);
  const ok = size <= limit;
  failed ||= !ok;
  console.log(`${ok ? '✓' : '✗'} ${budget.name}: ${format(size)} gzipped, limit ${budget.limit}`);
}
if (failed) {
  console.error('\nA bundle is over its budget. Make it smaller, or raise the limit in .size-limit.json on purpose.');
  process.exit(1);
}
