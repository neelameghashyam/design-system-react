import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Switch } from './Switch';

it('is a switch that reports its state', async () => {
  const onCheckedChange = vi.fn();
  render(<Switch label="Wi-Fi" onCheckedChange={onCheckedChange} />);
  await userEvent.click(screen.getByRole('switch', { name: 'Wi-Fi' }));
  expect(onCheckedChange).toHaveBeenCalledWith(true);
});

it('blocks changes while saving', () => {
  render(<Switch label="Wi-Fi" loading />);
  expect(screen.getByRole('switch')).toBeDisabled();
  expect(screen.getByRole('switch')).toHaveAttribute('aria-busy', 'true');
});
