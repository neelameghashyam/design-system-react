// Checks the library as apps get it: packs it, looks at what the package holds, installs it
// with npm in a new Vite + React app, type-checks that app strictly, builds it, and renders
// components with react-dom/server. Run after `pnpm build`.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const kit = join(root, 'projects/ui-kit');
const manifest = JSON.parse(readFileSync(join(kit, 'package.json'), 'utf8'));
const windows = process.platform === 'win32';

function run(command, args, cwd) {
  // npm and npx are scripts on Windows, which only a shell can start.
  return execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], shell: windows });
}

/** The version installed in the repository, so the test app uses the same. */
function installed(name, from = kit) {
  return JSON.parse(readFileSync(join(from, 'node_modules', name, 'package.json'), 'utf8')).version;
}

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

const work = mkdtempSync(join(tmpdir(), 'ui-kit-package-'));
try {
  // 1. What the package holds -----------------------------------------------------
  run('npm', ['pack', '--pack-destination', work, '--silent'], kit);
  const tarball = readdirSync(work).find((file) => file.endsWith('.tgz'));
  if (!tarball) fail('npm pack made no tarball.');
  const files = JSON.parse(run('npm', ['pack', '--dry-run', '--json', '--silent'], kit))[0].files.map((file) => file.path);
  for (const required of ['package.json', 'README.md', 'CHANGELOG.md', 'styles.d.ts', 'dist/index.js', 'dist/index.d.ts', 'dist/index.css']) {
    if (!files.includes(required)) fail(`the package has no ${required}.`);
  }
  const stray = files.filter((file) => /(^|\/)(src|test|\.storybook)\/|\.(stories|spec)\.|\.map$/.test(file) && !file.startsWith('dist/'));
  if (stray.length) fail(`the package holds files apps don't need: ${stray.join(', ')}`);
  console.log(`✓ The package holds ${files.length} files: ${tarball}`);

  // 2. The bundle only imports what the package depends on ---------------------------
  const bundle = readFileSync(join(kit, 'dist/index.js'), 'utf8');
  if (!bundle.startsWith('"use client"')) fail('dist/index.js does not start with "use client", which server components need.');
  const allowed = [...Object.keys(manifest.dependencies), ...Object.keys(manifest.peerDependencies)];
  const imported = [...bundle.matchAll(/^\s*(?:import|export)\b[^"';]*?["']([^"'.][^"']*)["']/gm)].map((match) => match[1]);
  const unknown = [...new Set(imported)].filter((name) => !allowed.some((dependency) => name === dependency || name.startsWith(`${dependency}/`)));
  if (unknown.length) fail(`dist/index.js imports packages that are not dependencies: ${unknown.join(', ')}`);
  console.log(`✓ The bundle imports only ${[...new Set(imported)].join(', ')}`);

  // 3. A new app installs, type-checks and builds it ----------------------------------
  const app = join(work, 'app');
  mkdirSync(join(app, 'src'), { recursive: true });
  writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'check-app', private: true, type: 'module' }, null, 2));
  writeFileSync(
    join(app, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          types: ['vite/client'],
        },
        include: ['src'],
      },
      null,
      2
    )
  );
  writeFileSync(join(app, 'index.html'), '<!doctype html><html lang="en"><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>');
  writeFileSync(
    join(app, 'src/App.tsx'),
    `import { Button, CoreUiProvider, DataTable, Form, FormField, Select, Toaster, useToast } from '@neelameghashyam/ui-kit-react';
import '@neelameghashyam/ui-kit-react/styles';

export function App() {
  const toast = useToast();
  return (
    <CoreUiProvider theme="dark" locale="de-DE">
      <Form onSubmit={() => toast.add({ title: 'Saved', variant: 'success' })}>
        <FormField label="Email" name="email" type="email" />
        <FormField label="Plan" name="plan">
          <Select items={[{ value: 'free', label: 'Free' }]} />
        </FormField>
        <Button type="submit">Save</Button>
      </Form>
      <DataTable columns={[{ key: 'name', label: 'Name', sortable: true }]} rows={[{ id: 1, name: 'Ada' }]} rowKey="id" />
      <Toaster />
    </CoreUiProvider>
  );
}
`
  );
  writeFileSync(
    join(app, 'src/main.tsx'),
    `import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<App />);
`
  );
  writeFileSync(
    join(app, 'ssr.mjs'),
    `import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import * as kit from '@neelameghashyam/ui-kit-react';

const html = renderToString(
  h(kit.CoreUiProvider, { theme: 'light' },
    h(kit.Button, null, 'Save'),
    h(kit.Calendar, { defaultValue: '2026-01-15', locale: 'en-US' }),
    h(kit.DataTable, { columns: [{ key: 'name', label: 'Name' }], rows: [{ name: 'Ada' }] }),
    h(kit.Header, { productName: 'Acme', items: [{ label: 'Home', href: '/' }] })
  )
);
if (!html.includes('Save') || !html.includes('January 2026') || !html.includes('Ada')) throw new Error('Server rendering lost content.');
console.log('rendered ' + html.length + ' characters');
`
  );

  const dependencies = [
    join(work, tarball),
    `react@${installed('react')}`,
    `react-dom@${installed('react-dom')}`,
    `@types/react@${installed('@types/react')}`,
    `@types/react-dom@${installed('@types/react-dom')}`,
    `vite@${installed('vite')}`,
    `@vitejs/plugin-react@${installed('@vitejs/plugin-react')}`,
    `typescript@${installed('typescript', root)}`,
  ];
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', ...dependencies], app);
  console.log('✓ npm installs it in a new app, with React', installed('react'));

  try {
    run('npx', ['tsc', '-p', '.'], app);
  } catch (error) {
    fail(`the app does not type-check with the package:\n${error.stdout}${error.stderr}`);
  }
  console.log('✓ The app type-checks, with skipLibCheck off');

  writeFileSync(join(app, 'vite.config.js'), `import react from '@vitejs/plugin-react';\nexport default { plugins: [react()], logLevel: 'error' };\n`);
  run('npx', ['vite', 'build'], app);
  const css = readdirSync(join(app, 'dist/assets')).find((file) => file.endsWith('.css'));
  if (!css || !readFileSync(join(app, 'dist/assets', css), 'utf8').includes('@layer ui-kit')) fail('the app build has no kit styles.');
  console.log('✓ Vite builds the app, with the kit styles in the ui-kit layer');

  console.log(`✓ react-dom/server ${run('node', ['ssr.mjs'], app).trim()}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
