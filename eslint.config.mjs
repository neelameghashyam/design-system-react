import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Atomic design: a layer may use its own layer and the ones before it.
const LAYERS = ['atoms', 'molecules', 'organisms', 'templates'];

const layerRules = LAYERS.map((layer, index) => ({
  files: [`projects/ui-kit/src/lib/${layer}/**/*.{ts,tsx}`],
  // Stories show components together, so they may use any layer.
  ignores: ['**/*.stories.tsx'],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: LAYERS.slice(index + 1).map((higher) => `**/${higher}/**`),
            message: `${layer} must not import from a higher layer.`,
          },
          {
            group: ['@neelameghashyam/ui-kit-react', '**/src/index', '../index', './index', '../../index'],
            message: 'Import the component file directly, to avoid circular imports.',
          },
        ].filter(({ group }) => group.length > 0),
      },
    ],
  },
}));

export default tseslint.config(
  { ignores: ['**/dist/**', '**/node_modules/**', '**/storybook-static/**', 'coverage/**', 'plan/**', '!projects/ui-kit/.storybook'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat['recommended-latest'],
  jsxA11y.flatConfigs.recommended,
  {
    languageOptions: { globals: globals.browser },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_', ignoreRestSiblings: true }],
      // Apps pass components in (icons, their router's link). Rendering them is the point.
      'react-hooks/static-components': 'off',
    },
  },
  { files: ['tools/**', '*.mjs', '**/*.config.ts', '**/.storybook/main.ts'], languageOptions: { globals: globals.node } },
  // Story mistakes, such as a story without a name or a wrong import.
  ...storybook.configs['flat/recommended'],
  ...layerRules
);
