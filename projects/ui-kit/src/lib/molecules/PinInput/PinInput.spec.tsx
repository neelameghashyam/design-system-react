import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { PinInput } from './PinInput';

it('moves on as digits are typed and reports the full code', async () => {
  const onComplete = vi.fn();
  render(<PinInput aria-label="Code" length={4} onComplete={onComplete} />);
  expect(screen.getByRole('group', { name: 'Code' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('textbox', { name: 'Character 1 of 4' }));
  await userEvent.keyboard('1a234');
  expect(onComplete).toHaveBeenCalledWith('1234');
});

it('fills every box from a paste, and goes back with Backspace', async () => {
  const onValueChange = vi.fn();
  render(<PinInput aria-label="Code" length={4} onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('textbox', { name: 'Character 1 of 4' }));
  await userEvent.paste('9876');
  expect(onValueChange).toHaveBeenLastCalledWith('9876');
  await userEvent.keyboard('{Backspace}');
  expect(onValueChange).toHaveBeenLastCalledWith('987');
});
