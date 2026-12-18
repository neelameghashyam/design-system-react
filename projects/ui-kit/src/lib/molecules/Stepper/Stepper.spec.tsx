import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Stepper } from './Stepper';

const items = [{ title: 'Account' }, { title: 'Profile' }, { title: 'Billing', error: true }];

it('marks the current step, says which are done, and only goes back when linear', async () => {
  const onValueChange = vi.fn();
  render(<Stepper items={items} defaultValue={1} onValueChange={onValueChange} />);
  expect(screen.getByRole('list', { name: 'Progress' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Account, Completed' })).toBeEnabled();
  expect(screen.getByRole('button', { name: 'Profile' })).toHaveAttribute('aria-current', 'step');
  expect(screen.getByRole('button', { name: 'Billing, Needs attention' })).toBeDisabled();
  await userEvent.click(screen.getByRole('button', { name: 'Account, Completed' }));
  expect(onValueChange).toHaveBeenCalledWith(0);
});

it('lets people skip ahead when not linear', async () => {
  const onValueChange = vi.fn();
  render(<Stepper items={items} linear={false} onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('button', { name: /Billing/ }));
  expect(onValueChange).toHaveBeenCalledWith(2);
});
