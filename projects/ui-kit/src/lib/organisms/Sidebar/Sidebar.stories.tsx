import type { Meta, StoryObj } from '@storybook/react-vite';
import { User } from '../../molecules/User/User';
import { navigationItems } from '../NavigationMenu/NavigationMenu.stories';
import { Sidebar } from './Sidebar';

const meta = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Workspace',
    items: navigationItems,
    currentPath: '/projects',
    collapsible: true,
    footer: (collapsed: boolean) => (collapsed ? null : <User name="Ada Lovelace" description="Admin" size="sm" />),
  },
  decorators: [(Story) => <div style={{ height: 480 }}>{Story()}</div>],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Collapsed: Story = { args: { defaultCollapsed: true } };
