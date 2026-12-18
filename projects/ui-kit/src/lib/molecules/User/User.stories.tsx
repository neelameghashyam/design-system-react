import type { Meta, StoryObj } from '@storybook/react-vite';
import { User } from './User';

const meta = {
  title: 'Molecules/User',
  component: User,
  tags: ['autodocs'],
  args: { name: 'Ada Lovelace', description: 'ada@example.com' },
} satisfies Meta<typeof User>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AsLink: Story = { args: { href: '#profile' } };
export const Large: Story = { args: { size: 'lg', description: 'Engineering lead' } };
