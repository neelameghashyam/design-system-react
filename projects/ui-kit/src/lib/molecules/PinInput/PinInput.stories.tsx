import type { Meta, StoryObj } from '@storybook/react-vite';
import { PinInput } from './PinInput';

const meta = {
  title: 'Molecules/PinInput',
  component: PinInput,
  tags: ['autodocs'],
  args: { 'aria-label': 'Verification code' },
} satisfies Meta<typeof PinInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: '123456' } };
export const Masked: Story = { args: { mask: true, length: 4, defaultValue: '12' } };
export const WithError: Story = { args: { defaultValue: '1234', error: 'That code has expired.' } };
