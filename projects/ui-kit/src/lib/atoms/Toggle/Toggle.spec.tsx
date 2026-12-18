import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Toggle } from './Toggle';

it('stays pressed and reports it', async () => {
  const onPressedChange = vi.fn();
  render(<Toggle onPressedChange={onPressedChange}>Bold</Toggle>);
  const toggle = screen.getByRole('button', { name: 'Bold' });
  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(onPressedChange).toHaveBeenCalledWith(true);
});
