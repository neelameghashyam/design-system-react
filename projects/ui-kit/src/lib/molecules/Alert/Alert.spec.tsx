import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Alert } from './Alert';

it('interrupts screen readers only for errors', () => {
  const { rerender } = render(<Alert variant="danger" title="Failed" />);
  expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  rerender(<Alert variant="info" title="Note" />);
  expect(screen.queryByRole('alert')).toBeNull();
});

it('closes with its button', async () => {
  const onClose = vi.fn();
  render(<Alert title="Note" onClose={onClose} />);
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(onClose).toHaveBeenCalledOnce();
});
