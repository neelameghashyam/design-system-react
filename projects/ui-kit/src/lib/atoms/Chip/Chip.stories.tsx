import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell } from 'lucide-react';
import { Button } from '../Button/Button';
import { Chip } from './Chip';

const meta = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { text: 3, label: '3 unread notifications' },
  render: (args) => (
    <Chip {...args}>
      <Button variant="ghost" square icon={Bell} aria-label="Notifications" />
    </Chip>
  ),
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dot: Story = { args: { text: undefined, label: 'New notifications', color: 'primary' } };
export const OverMax: Story = { args: { text: 120, label: 'More than 99 notifications' } };

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      {(['primary', 'success', 'warning', 'danger', 'neutral'] as const).map((color) => (
        <Chip key={color} color={color} text={5} label={`5 ${color}`}>
          <Button variant="ghost" square icon={Bell} aria-label={`Notifications, ${color}`} />
        </Chip>
      ))}
    </div>
  ),
};
