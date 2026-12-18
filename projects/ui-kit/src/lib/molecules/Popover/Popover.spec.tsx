import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { Popover } from './Popover';

it('opens from its trigger, closes from inside, and returns focus', async () => {
  render(
    <Popover trigger={<button>Share</button>} aria-label="Share">
      {(close) => <button onClick={close}>Done</button>}
    </Popover>
  );
  await userEvent.click(screen.getByRole('button', { name: 'Share' }));
  expect(screen.getByRole('dialog', { name: 'Share' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Done' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('button', { name: 'Share' })).toHaveFocus();
});

it('closes with Escape', async () => {
  render(
    <Popover trigger={<button>Open</button>} defaultOpen aria-label="Panel">
      Content
    </Popover>
  );
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
});
