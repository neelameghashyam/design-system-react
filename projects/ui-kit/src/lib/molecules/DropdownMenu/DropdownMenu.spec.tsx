import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { DropdownMenu } from './DropdownMenu';

it('opens, runs an item and closes', async () => {
  const onSelect = vi.fn();
  render(
    <DropdownMenu items={[{ label: 'Edit', onSelect }, { label: 'Delete', danger: true }]}>
      <button>Actions</button>
    </DropdownMenu>
  );
  await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
  await userEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
  expect(onSelect).toHaveBeenCalledWith(false);
  expect(screen.queryByRole('menu')).toBeNull();
});

it('toggles checkbox items without closing', async () => {
  const onSelect = vi.fn();
  render(
    <DropdownMenu items={[{ label: 'View', items: [{ label: 'Archived', checked: false, onSelect }] }]}>
      <button>View</button>
    </DropdownMenu>
  );
  await userEvent.click(screen.getByRole('button', { name: 'View' }));
  await userEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Archived' }));
  expect(onSelect).toHaveBeenCalledWith(true);
  expect(screen.getByRole('menu')).toBeInTheDocument();
});

it('renders links as links', async () => {
  render(
    <DropdownMenu items={[{ label: 'Docs', href: '/docs' }]}>
      <button>Help</button>
    </DropdownMenu>
  );
  await userEvent.click(screen.getByRole('button', { name: 'Help' }));
  expect(screen.getByRole('menuitem', { name: 'Docs' })).toHaveAttribute('href', '/docs');
});
