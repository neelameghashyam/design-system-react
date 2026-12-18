import js from '@eslint/js';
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
  { ignores: ['**/dist/**', '**/node_modules/**', '**/storybook-static/**', 'coverage/**', 'plan/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: globals.browser },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_' }],
    },
  },
  { files: ['tools/**', '*.mjs', '**/*.config.ts', '**/.storybook/main.ts'], languageOptions: { globals: globals.node } },
  ...layerRules
);
