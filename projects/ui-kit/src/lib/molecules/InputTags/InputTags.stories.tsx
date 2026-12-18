import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputTags } from './InputTags';

const meta = {
  title: 'Molecules/InputTags',
  component: InputTags,
  tags: ['autodocs'],
  args: { 'aria-label': 'Invite by email', defaultValue: ['ada@example.com', 'grace@example.com'], placeholder: 'Add an email', style: { maxWidth: 420 } },
} satisfies Meta<typeof InputTags>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { defaultValue: [] } };
export const LimitedToThree: Story = { args: { max: 3 } };
