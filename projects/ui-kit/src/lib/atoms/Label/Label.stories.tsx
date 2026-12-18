import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';

const meta = {
  title: 'Atoms/Label',
  component: Label,
  tags: ['autodocs'],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 4 }}>
      <Label {...args} htmlFor="email">
        Email
      </Label>
      <input id="email" />
    </div>
  ),
};

export const Required: Story = { ...Default, args: { required: true } };
