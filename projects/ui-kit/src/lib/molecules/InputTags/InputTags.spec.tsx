import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { InputTags } from './InputTags';

it('adds tags with Enter and the separator, without duplicates', async () => {
  const onValueChange = vi.fn();
  render(<InputTags aria-label="Tags" onValueChange={onValueChange} />);
  const input = screen.getByRole('textbox', { name: 'Tags' });
  await userEvent.type(input, 'red{Enter}blue,red,');
  expect(onValueChange).toHaveBeenLastCalledWith(['red', 'blue']);
});

it('removes tags with their button and with Backspace', async () => {
  const onValueChange = vi.fn();
  render(<InputTags aria-label="Tags" defaultValue={['a', 'b', 'c']} onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('button', { name: 'Remove b' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['a', 'c']);
  await userEvent.keyboard('{Backspace}');
  expect(onValueChange).toHaveBeenLastCalledWith(['a']);
});

it('stops at max', async () => {
  render(<InputTags aria-label="Tags" defaultValue={['a']} max={1} />);
  expect(screen.getByRole('textbox', { name: 'Tags' })).toBeDisabled();
});
