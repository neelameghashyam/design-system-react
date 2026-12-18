import type { Preview } from '@storybook/react-vite';
import { CoreUiProvider } from '../src';
import '../src/styles/main.scss';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => (
      <CoreUiProvider theme={globals.theme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </CoreUiProvider>
    ),
  ],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    options: {
      storySort: {
        order: ['Getting Started', ['Introduction', 'Theming', 'Forms'], 'Design System', 'Atoms', 'Molecules', 'Organisms', 'Templates'],
      },
    },
  },
};

export default preview;
