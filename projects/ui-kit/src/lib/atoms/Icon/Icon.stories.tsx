import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, Bell, Heart, Mail } from 'lucide-react';
import type { IconSource } from '../../internal/types';
import { Icon } from './Icon';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { icon: Mail as IconSource, size: 'md' },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Icon icon={Bell} size="sm" />
      <Icon icon={Bell} size="md" />
      <Icon icon={Bell} size="lg" />
    </div>
  ),
};

export const WithLabel: Story = { args: { icon: <Heart />, label: 'Favourite' } };

export const FlipsRightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Icon icon={ArrowRight} flip label="Next" />
    </div>
  ),
};
