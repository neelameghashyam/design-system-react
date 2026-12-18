import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { SearchInput } from './SearchInput';

it('clears with its button and with Escape', async () => {
  const onValueChange = vi.fn();
  render(<SearchInput aria-label="Search" onValueChange={onValueChange} />);
  const input = screen.getByRole('searchbox', { name: 'Search' });
  await userEvent.type(input, 'abc');
  await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(onValueChange).toHaveBeenLastCalledWith('');
  expect(input).toHaveFocus();
  await userEvent.type(input, 'x{Escape}');
  expect(input).toHaveValue('');
});
