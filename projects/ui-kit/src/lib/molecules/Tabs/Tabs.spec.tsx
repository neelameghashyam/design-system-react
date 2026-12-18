import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';

const items = [
  { value: 'a', label: 'Alpha', content: 'Panel A', disabled: true },
  { value: 'b', label: 'Beta', content: 'Panel B' },
  { value: 'c', label: 'Gamma', content: 'Panel C' },
];

it('starts on the first enabled tab and moves with the arrow keys', async () => {
  const onValueChange = vi.fn();
  render(<Tabs items={items} label="Demo" onValueChange={onValueChange} />);
  expect(screen.getByRole('tablist', { name: 'Demo' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Beta' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel B');
  screen.getByRole('tab', { name: 'Beta' }).focus();
  await userEvent.keyboard('{ArrowRight}');
  expect(onValueChange).toHaveBeenCalledWith('c');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel C');
});
