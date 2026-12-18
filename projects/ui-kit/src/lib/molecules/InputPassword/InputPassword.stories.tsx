import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputPassword } from './InputPassword';

const meta = {
  title: 'Molecules/InputPassword',
  component: InputPassword,
  tags: ['autodocs'],
  args: { 'aria-label': 'Password', defaultValue: 'correct horse', style: { maxWidth: 320 } },
} satisfies Meta<typeof InputPassword>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'Use at least 12 characters.' } };
