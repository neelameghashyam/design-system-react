import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ConfirmDialog } from './ConfirmDialog';

it('asks, starts on Confirm, and reports the answer', async () => {
  const onConfirm = vi.fn();
  render(<ConfirmDialog open title="Publish?" onConfirm={onConfirm} />);
  expect(screen.getByRole('alertdialog', { name: 'Publish?' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Confirm' })).toHaveFocus();
  await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
  expect(onConfirm).toHaveBeenCalledOnce();
});

it('starts on Cancel for dangerous actions, and cancels with Escape', async () => {
  const onCancel = vi.fn();
  const onOpenChange = vi.fn();
  render(<ConfirmDialog open danger title="Delete?" onCancel={onCancel} onOpenChange={onOpenChange} />);
  expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  await userEvent.keyboard('{Escape}');
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

it('blocks both buttons while busy', () => {
  render(<ConfirmDialog open loading title="Saving" />);
  expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
});
