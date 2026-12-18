import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { cssLayer } from '../../tools/css-layer.mjs';

const here = import.meta.dirname;

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: resolve(here, 'tsconfig.build.json'),
      entryRoot: resolve(here, 'src'),
      outDirs: resolve(here, 'dist'),
    }),
  ],
  css: { postcss: { plugins: [cssLayer()] } },
  build: {
    lib: {
      entry: resolve(here, 'src/index.ts'),
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'index',
    },
    outDir: resolve(here, 'dist'),
    cssCodeSplit: false,
    sourcemap: true,
    // Apps minify; readable code is easier to debug in their dev tools.
    minify: false,
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^radix-ui($|\/)/, /^@radix-ui\//, /^class-variance-authority/, /^lucide-react/],
      output: {
        // Every component is interactive, so React Server Components treat the kit as client code.
        banner: "'use client';",
      },
    },
  },
});
