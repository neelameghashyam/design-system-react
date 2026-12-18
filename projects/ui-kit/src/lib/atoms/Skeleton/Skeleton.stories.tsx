import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = { args: { width: '60%' } };

export const ProfileCard: Story = {
  render: () => (
    <div aria-busy="true" style={{ display: 'flex', gap: 12, alignItems: 'center', maxWidth: 320 }}>
      <Skeleton shape="circle" />
      <div style={{ flex: 1, display: 'grid', gap: 8 }}>
        <Skeleton width="70%" />
        <Skeleton width="40%" />
      </div>
    </div>
  ),
};
