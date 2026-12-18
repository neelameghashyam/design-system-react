import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

const meta = {
  title: 'Atoms/Divider',
  component: Divider,
  tags: ['autodocs'],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const WithLabel: Story = { args: { label: 'or' } };

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', height: 24, alignItems: 'center' }}>
      <span>Profile</span>
      <Divider orientation="vertical" />
      <span>Settings</span>
    </div>
  ),
};
