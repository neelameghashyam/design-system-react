import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { cssLayer } from '../../tools/css-layer.mjs';

const here = import.meta.dirname;

// The playground uses the kit's source, so changes show without a build.
export default defineConfig({
  root: here,
  plugins: [react()],
  css: { postcss: { plugins: [cssLayer()] } },
  resolve: {
    alias: [
      { find: /^@neelameghashyam\/ui-kit-react\/styles$/, replacement: resolve(here, '../ui-kit/src/styles/main.scss') },
      { find: /^@neelameghashyam\/ui-kit-react$/, replacement: resolve(here, '../ui-kit/src/index.ts') },
    ],
  },
  // Relative, so the site works under any path, such as /playground/ on GitHub Pages.
  base: './',
  build: { outDir: resolve(here, '../../dist/playground'), emptyOutDir: true },
});
