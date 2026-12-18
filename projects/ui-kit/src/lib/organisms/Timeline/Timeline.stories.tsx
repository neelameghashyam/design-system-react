import type { Meta, StoryObj } from '@storybook/react-vite';
import { Package } from 'lucide-react';
import { Timeline } from './Timeline';

const meta = {
  title: 'Organisms/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  args: {
    items: [
      { title: 'Order placed', time: 'Mar 10, 09:30', dateTime: '2026-03-10T09:30', status: 'success', statusLabel: 'done' },
      { title: 'Payment failed', description: 'The card was declined. We sent the customer an email.', time: 'Mar 10, 09:31', status: 'danger', statusLabel: 'failed' },
      { title: 'Packed', icon: Package, time: 'Mar 11, 14:02' },
      { title: 'Shipped', description: 'Expected on Friday.' },
    ],
  },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
