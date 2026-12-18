import type { Meta, StoryObj } from '@storybook/react-vite';
import { Rating } from './Rating';

const meta = {
  title: 'Atoms/Rating',
  component: Rating,
  tags: ['autodocs'],
  args: { label: 'Your rating', defaultValue: 3 },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 3.5 } };
export const Disabled: Story = { args: { disabled: true } };
export const WithError: Story = { args: { defaultValue: 0, error: 'Choose a rating.' } };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Rating size="sm" label="Small" defaultValue={2} />
      <Rating size="md" label="Medium" defaultValue={3} />
      <Rating size="lg" label="Large" defaultValue={4} />
    </div>
  ),
};
