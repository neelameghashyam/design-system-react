import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Kbd } from './Kbd';

it('shows each key, with mod as Ctrl outside a Mac', () => {
  const { container } = render(<Kbd keys={['mod', 'K']} size="lg" />);
  const keys = [...container.querySelectorAll('kbd')].map((kbd) => kbd.textContent);
  expect(keys).toEqual(['Ctrl', 'K']);
  expect(container.querySelector('kbd')).toHaveClass('cu-kbd--lg');
});

it('shows its children as a key', () => {
  const { container } = render(<Kbd>Esc</Kbd>);
  expect(container.querySelectorAll('kbd')).toHaveLength(1);
});
