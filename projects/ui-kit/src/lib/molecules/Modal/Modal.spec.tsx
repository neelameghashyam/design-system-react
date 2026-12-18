import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('opens from its trigger as a named dialog and returns focus on close', async () => {
    render(<Modal trigger={<button>Open</button>} title="Invite" description="Send links" footer={(close) => <button onClick={close}>Done</button>} />);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog', { name: 'Invite' });
    expect(dialog).toHaveAccessibleDescription('Send links');
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
  });

  it('closes with Escape and its close button, and reports it', async () => {
    const onOpenChange = vi.fn();
    render(<Modal open title="Invite" onOpenChange={onOpenChange} />);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it('stays open when not dismissible', async () => {
    const onOpenChange = vi.fn();
    render(<Modal open title="Wait" dismissible={false} onOpenChange={onOpenChange} />);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('takes its name from aria-label without a title', () => {
    render(
      <Modal open aria-label="Preview" dismissible={false}>
        Content
      </Modal>
    );
    expect(screen.getByRole('dialog', { name: 'Preview' })).toBeInTheDocument();
  });
});
