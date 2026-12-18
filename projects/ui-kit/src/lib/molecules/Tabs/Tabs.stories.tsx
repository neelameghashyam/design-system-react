import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    label: 'Project',
    items: [
      { value: 'overview', label: 'Overview', content: 'A summary of the project.' },
      { value: 'activity', label: 'Activity', badge: 4, content: 'Four changes this week.' },
      { value: 'settings', label: 'Settings', content: 'Name, members and visibility.' },
      { value: 'archive', label: 'Archive', disabled: true },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Pill: Story = { args: { variant: 'pill' } };
export const Vertical: Story = { args: { orientation: 'vertical' } };
