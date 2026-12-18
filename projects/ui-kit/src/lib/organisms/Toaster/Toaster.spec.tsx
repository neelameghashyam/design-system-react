import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { toast } from './toast';
import { Toaster } from './Toaster';

afterEach(() => act(() => toast.remove()));

it('shows, updates and closes toasts', async () => {
  render(<Toaster />);
  let id = 0;
  act(() => {
    id = toast.add({ title: 'Saving…' });
  });
  expect(screen.getByText('Saving…')).toBeInTheDocument();
  act(() => toast.update(id, { title: 'Saved', variant: 'success' }));
  expect(screen.getByText('Saved')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByText('Saved')).not.toBeInTheDocument();
});

it('shows only the newest when there are more than max', () => {
  render(<Toaster max={2} />);
  act(() => {
    ['One', 'Two', 'Three'].forEach((title) => toast.add({ title }));
  });
  expect(screen.queryByText('One')).not.toBeInTheDocument();
  expect(screen.getByText('Three')).toBeInTheDocument();
});

it('runs the action', async () => {
  let clicked = false;
  render(<Toaster />);
  act(() => {
    toast.add({ title: 'Deleted', action: { label: 'Undo', onClick: () => (clicked = true) } });
  });
  await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
  expect(clicked).toBe(true);
});
