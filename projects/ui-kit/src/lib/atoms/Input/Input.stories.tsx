import type { Meta, StoryObj } from '@storybook/react-vite';
import { Mail, Search } from 'lucide-react';
import { Input } from './Input';

const meta = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'you@example.com', 'aria-label': 'Email', style: { maxWidth: 320 } },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithIcon: Story = { args: { icon: Mail } };
export const WithError: Story = { args: { defaultValue: 'not-an-email', error: 'Enter a valid email address.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'you@example.com' } };
export const Loading: Story = { args: { icon: Search, placeholder: 'Search…', 'aria-label': 'Search', loading: true } };

export const PrefixAndSuffix: Story = {
  args: { prefix: <span aria-hidden="true">€</span>, suffix: <span aria-hidden="true">/ month</span>, placeholder: '0.00', 'aria-label': 'Price per month' },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <Input size="sm" aria-label="Small" placeholder="Small" />
      <Input size="md" aria-label="Medium" placeholder="Medium" />
      <Input size="lg" aria-label="Large" placeholder="Large" />
    </div>
  ),
};
