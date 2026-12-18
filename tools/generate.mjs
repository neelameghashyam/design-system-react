#!/usr/bin/env node
/**
 * Component generator.
 *
 *   pnpm generate <atoms|molecules|organisms|templates> <ComponentName>
 *
 * Creates src/lib/<layer>/<Name>/ with <Name>.tsx, <Name>.scss, <Name>.stories.tsx and
 * <Name>.spec.tsx, and adds the component to its layer's index.ts and index.scss.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const LAYERS = ['atoms', 'molecules', 'organisms', 'templates'];
const [, , layer, rawName] = process.argv;

if (!LAYERS.includes(layer) || !/^[A-Za-z][A-Za-z0-9]*$/.test(rawName ?? '')) {
  console.error('Usage: pnpm generate <atoms|molecules|organisms|templates> <ComponentName>');
  process.exit(1);
}

const name = rawName[0].toUpperCase() + rawName.slice(1);
const kebab = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const title = layer[0].toUpperCase() + layer.slice(1);
const layerDir = resolve(import.meta.dirname, '../projects/ui-kit/src/lib', layer);
const dir = resolve(layerDir, name);

if (existsSync(dir)) {
  console.error(`${layer}/${name} already exists.`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

const files = {
  [`${name}.tsx`]: `import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

const ${name.toLowerCase()} = cva('cu-${kebab}', {
  variants: {
    size: { sm: 'cu-${kebab}--sm', md: 'cu-${kebab}--md', lg: 'cu-${kebab}--lg' },
  },
  defaultVariants: { size: 'md' },
});

export interface ${name}Props extends ComponentProps<'div'>, VariantProps<typeof ${name.toLowerCase()}> {}

export function ${name}({ size, className, ...props }: ${name}Props) {
  return <div className={cx(${name.toLowerCase()}({ size }), className)} {...props} />;
}
`,
  [`${name}.scss`]: `@use '../../../styles/mixins' as *;

.cu-${kebab} {
  display: block;
}
`,
  [`${name}.stories.tsx`]: `import type { Meta, StoryObj } from '@storybook/react-vite';
import { ${name} } from './${name}';

const meta = {
  title: '${title}/${name}',
  component: ${name},
  tags: ['autodocs'],
  args: { children: '${name}' },
} satisfies Meta<typeof ${name}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
`,
  [`${name}.spec.tsx`]: `import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ${name} } from './${name}';

it('renders its content', () => {
  render(<${name}>Hello</${name}>);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
`,
};

for (const [file, content] of Object.entries(files)) writeFileSync(resolve(dir, file), content);

function append(file, line) {
  const path = resolve(layerDir, file);
  const current = existsSync(path) ? readFileSync(path, 'utf8').replace(/^export \{\};\n?/m, '') : '';
  if (current.includes(line)) return;
  writeFileSync(path, current + (current === '' || current.endsWith('\n') ? '' : '\n') + line + '\n');
}

append('index.ts', `export * from './${name}/${name}';`);
append('index.scss', `@use './${name}/${name}';`);

console.log(`Created ${layer}/${name}/ (component, styles, stories, test) and exported it.`);
