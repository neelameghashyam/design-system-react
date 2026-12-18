import type { Meta, StoryObj } from '@storybook/react-vite';
import { House } from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';

const meta = {
  title: 'Molecules/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Home', href: '#', icon: House },
      { label: 'Projects', href: '#projects' },
      { label: 'Design system', href: '#design-system' },
      { label: 'Components', href: '#components' },
      { label: 'Breadcrumb' },
    ],
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Collapsed: Story = { args: { max: 3 } };
