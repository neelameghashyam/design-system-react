import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Pencil, Share2, Trash2 } from 'lucide-react';
import { Button } from '../../atoms/Button/Button';
import { DropdownMenu } from './DropdownMenu';

const meta = {
  title: 'Molecules/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  args: {
    children: <Button variant="outline">Actions</Button>,
    items: [
      { label: 'Edit', icon: Pencil, shortcut: ['mod', 'E'] },
      { label: 'Duplicate', icon: Copy },
      { label: 'Share', icon: Share2, children: [{ label: 'Copy link' }, { label: 'Email' }] },
      { label: 'View', items: [{ label: 'Show archived', checked: true }, { label: 'Compact rows', checked: false }] },
      { items: [{ label: 'Delete', icon: Trash2, danger: true }] },
    ],
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
