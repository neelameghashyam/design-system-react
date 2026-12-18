import type { StorybookConfig } from '@storybook/react-vite';
import { cssLayer } from '../../../tools/css-layer.mjs';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal(config) {
    // Shows the components the way apps get them: in the `ui-kit` CSS layer.
    config.css = { ...config.css, postcss: { plugins: [cssLayer()] } };
    return config;
  },
};

export default config;
