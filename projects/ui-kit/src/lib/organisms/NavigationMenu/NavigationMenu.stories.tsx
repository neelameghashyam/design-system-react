import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartColumn, FolderKanban, House, Settings, Users } from 'lucide-react';
import type { NavigationItem } from '../../internal/navigation';
import { NavigationMenu } from './NavigationMenu';

export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/', icon: House },
  { label: 'Projects', href: '/projects', icon: FolderKanban, badge: 3 },
  {
    label: 'Reports',
    icon: ChartColumn,
    children: [
      { label: 'Sales', href: '/reports/sales' },
      { label: 'Traffic', href: '/reports/traffic' },
    ],
  },
  { label: 'Team', href: '/team', icon: Users },
  { label: 'Settings', href: '/settings', icon: Settings, disabled: true },
];

const meta = {
  title: 'Organisms/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  excludeStories: ['navigationItems'],
  args: { items: navigationItems, currentPath: '/reports/sales' },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' }, decorators: [(Story) => <div style={{ maxWidth: 240 }}>{Story()}</div>] };
export const Collapsed: Story = { args: { orientation: 'vertical', collapsed: true } };
