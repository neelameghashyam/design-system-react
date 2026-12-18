import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import type { BrowserCommand } from 'vitest/node';
import { cssLayer } from '../../tools/css-layer.mjs';

const here = import.meta.dirname;
const BROWSER_TESTS = '**/*.browser.spec.tsx';
/** Only matters when something fails. CI machines can be several times slower. */
const SLOW_MACHINE = 60_000;

/** Lets a test switch on high-contrast mode, reduced motion or a colour scheme. */
const emulateMedia: BrowserCommand<[Parameters<import('playwright').Page['emulateMedia']>[0]]> = async ({ page }, media) => {
  await page.emulateMedia(media);
};

/** Browsers for the browser tests: `BROWSERS=chromium,firefox,webkit`. Chromium by default. */
const BROWSERS = (process.env.BROWSERS ?? 'chromium').split(',').map((name) => ({
  browser: name.trim() as 'chromium' | 'firefox' | 'webkit',
}));

export default defineConfig({
  root: here,
  plugins: [react()],
  css: { postcss: { plugins: [cssLayer()] } },
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/lib/**'],
      exclude: ['**/*.stories.tsx', '**/*.spec.tsx', '**/index.ts'],
      reporter: ['text-summary', 'html'],
      // A little under what the tests reach, so a change that drops coverage fails.
      thresholds: { statements: 90, branches: 82, functions: 86, lines: 92 },
      reportsDirectory: resolve(here, '../../dist/coverage'),
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          testTimeout: SLOW_MACHINE,
          setupFiles: ['test/setup.ts'],
          include: ['{src,test}/**/*.spec.{ts,tsx}'],
          exclude: [BROWSER_TESTS],
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: [BROWSER_TESTS],
          testTimeout: SLOW_MACHINE,
          setupFiles: ['test/setup.ts'],
          expect: { poll: { timeout: 10_000 } },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: BROWSERS,
            commands: { emulateMedia },
            viewport: { width: 900, height: 600 },
            screenshotFailures: false,
          },
        },
      },
    ],
  },
});
