import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type CSSProperties } from 'react';

const meta = { title: 'Design System/Tokens' } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Finds the variables in the loaded styles, so this page can't fall behind. */
function tokens(prefix: string): string[] {
  const rules = [...document.styleSheets].flatMap((sheet) => {
    try {
      return [...sheet.cssRules];
    } catch {
      return []; // a sheet from another address
    }
  });
  const collect = (list: CSSRule[]): CSSStyleRule[] =>
    list.flatMap((rule) => (rule instanceof CSSStyleRule ? [rule] : 'cssRules' in rule ? collect([...(rule as CSSGroupingRule).cssRules]) : []));
  const names = collect(rules).flatMap((rule) => (rule.selectorText === ':root' ? [...rule.style] : []));
  return [...new Set(names)].filter((name) => name.startsWith(prefix));
}

function TokenList({ prefix, sample }: { prefix: string; sample: (name: string) => CSSProperties }) {
  const [names] = useState(() => tokens(prefix));
  const value = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name);
  return (
    <ul style={{ display: 'grid', gap: 12, margin: 0, padding: 0, listStyle: 'none' }}>
      {names.map((name) => (
        <li key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 14, color: 'var(--color-text)' }}>
          <span style={sample(name)}>{prefix === '--font-size-' ? 'Aa' : null}</span>
          <code>{name}</code>
          <span style={{ color: 'var(--color-text-muted)' }}>{value(name)}</span>
        </li>
      ))}
    </ul>
  );
}

const list = (prefix: string, sample: (name: string) => CSSProperties): Story => ({
  render: () => <TokenList prefix={prefix} sample={sample} />,
});

export const Colors = list('--color-', (name) => ({
  width: 48,
  height: 32,
  borderRadius: 4,
  border: '1px solid var(--color-border)',
  background: `var(${name})`,
}));
export const Spacing = list('--space-', (name) => ({ width: `var(${name})`, height: 16, background: 'var(--color-primary)' }));
export const Radius = list('--radius-', (name) => ({
  width: 48,
  height: 48,
  border: '2px solid var(--color-primary)',
  borderRadius: `var(${name})`,
}));
export const FontSizes = list('--font-size-', (name) => ({ fontSize: `var(${name})` }));
export const ControlHeights = list('--control-height-', (name) => ({
  width: 48,
  height: `var(${name})`,
  border: '1px solid var(--color-border-strong)',
}));
export const Shadows = list('--shadow-', (name) => ({
  width: 72,
  height: 48,
  borderRadius: 8,
  background: 'var(--color-bg)',
  boxShadow: `var(${name})`,
}));
