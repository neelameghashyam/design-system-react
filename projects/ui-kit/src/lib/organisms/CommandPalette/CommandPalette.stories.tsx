import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilePlus, FolderKanban, House, LogOut, Settings, Users } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Kbd } from '../../atoms/Kbd/Kbd';
import { CommandPalette, type CommandGroup, type CommandPaletteProps } from './CommandPalette';

const groups: CommandGroup[] = [
  {
    label: 'Go to',
    items: [
      { id: 'home', label: 'Home', icon: House, href: '#home' },
      { id: 'projects', label: 'Projects', icon: FolderKanban, href: '#projects', keywords: ['work'] },
      { id: 'team', label: 'Team', icon: Users, href: '#team', keywords: ['people', 'members'] },
    ],
  },
  {
    label: 'Actions',
    items: [
      { id: 'new', label: 'New project', icon: FilePlus, shortcut: ['mod', 'N'] },
      { id: 'settings', label: 'Settings', icon: Settings, description: 'Theme, language and notifications' },
      { id: 'logout', label: 'Sign out', icon: LogOut, disabled: true },
    ],
  },
];

const meta: Meta<CommandPaletteProps> = {
  title: 'Organisms/CommandPalette',
  component: CommandPalette,
  tags: ['autodocs'],
  args: { groups, recentKey: 'storybook-commands' },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search <Kbd keys={['mod', 'K']} size="sm" />
        </Button>
        <CommandPalette {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};

export default meta;
type Story = StoryObj<CommandPaletteProps>;

export const Default: Story = {};
export const WithRemoteResults: Story = {
  args: {
    loadGroups: async (search: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return search ? [{ label: 'Documents', items: [{ id: `doc-${search}`, label: `Report about “${search}”` }] }] : [];
    },
  },
};
