import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Card } from './Card';

const meta = {
  title: 'Atoms/Card',
  component: Card,
  tags: ['autodocs'],
  args: { children: 'Cards group related content.', style: { maxWidth: 360 } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHeaderAndFooter: Story = {
  args: {
    title: 'Team plan',
    description: 'For teams up to 20 people',
    children: 'Unlimited projects, shared components and priority support.',
    footer: (
      <>
        <Button>Upgrade</Button>
        <Button variant="ghost">Compare plans</Button>
      </>
    ),
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <Card variant="elevated" title="Elevated">With a shadow</Card>
      <Card variant="outline" title="Outline">With a border</Card>
      <Card variant="soft" title="Soft">On a tint</Card>
    </div>
  ),
};
