import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

it('reports its new state', async () => {
  const onCheckedChange = vi.fn();
  render(<Checkbox label="Updates" onCheckedChange={onCheckedChange} />);
  await userEvent.click(screen.getByRole('checkbox', { name: 'Updates' }));
  expect(onCheckedChange).toHaveBeenCalledWith(true);
});

it('shows a dash for some checked', () => {
  render(<Checkbox label="All" indeterminate />);
  expect(screen.getByRole('checkbox', { name: 'All' })).toBePartiallyChecked();
});

it('describes its error', () => {
  render(<Checkbox label="Terms" error="Accept the terms" />);
  const checkbox = screen.getByRole('checkbox', { name: 'Terms' });
  expect(checkbox).toBeInvalid();
  expect(checkbox).toHaveAccessibleDescription('Accept the terms');
});
