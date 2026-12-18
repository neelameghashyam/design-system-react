import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandPalette, type CommandGroup } from './CommandPalette';

const newProject = vi.fn();
const groups: CommandGroup[] = [
  {
    label: 'Actions',
    items: [
      { id: 'new', label: 'New project', onSelect: newProject },
      { id: 'invite', label: 'Invite people', keywords: ['team'] },
      { id: 'off', label: 'Sign out', disabled: true },
    ],
  },
];

beforeEach(() => {
  localStorage.clear();
  newProject.mockClear();
});

describe('CommandPalette', () => {
  it('opens with Ctrl+K and filters by label and keywords', async () => {
    render(<CommandPalette groups={groups} />);
    await userEvent.keyboard('{Control>}k{/Control}');
    const search = await screen.findByRole('combobox', { name: 'Search and commands' });
    expect(search).toHaveFocus();
    await userEvent.type(search, 'team');
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Invite people']);
  });

  it('runs the chosen command with Enter, skipping disabled ones, and remembers it', async () => {
    const onSelect = vi.fn();
    const { unmount } = render(<CommandPalette groups={groups} recentKey="commands" onSelect={onSelect} defaultOpen />);
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{Enter}');
    expect(newProject).toHaveBeenCalled();
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'new' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    unmount();
    render(<CommandPalette groups={groups} recentKey="commands" defaultOpen />);
    expect(screen.getByRole('group', { name: 'Recent' })).toHaveTextContent('New project');
  });

  it('says when nothing matches', async () => {
    render(<CommandPalette groups={groups} defaultOpen />);
    await userEvent.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.getByRole('status')).toHaveTextContent('No results');
  });
});
