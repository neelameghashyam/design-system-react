import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { RadioGroup } from './RadioGroup';

const items = [
  { value: 'a', label: 'Alpha', description: 'First' },
  { value: 'b', label: 'Beta' },
];

it('chooses one option and reports it', async () => {
  const onValueChange = vi.fn();
  render(<RadioGroup items={items} aria-label="Letters" onValueChange={onValueChange} />);
  expect(screen.getByRole('radiogroup', { name: 'Letters' })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: 'Alpha' })).toHaveAccessibleDescription('First');
  await userEvent.click(screen.getByRole('radio', { name: 'Beta' }));
  expect(onValueChange).toHaveBeenCalledWith('b');
  expect(screen.getByRole('radio', { name: 'Beta' })).toBeChecked();
});
