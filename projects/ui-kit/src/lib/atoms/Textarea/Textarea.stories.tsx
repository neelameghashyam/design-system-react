import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { 'aria-label': 'Message', placeholder: 'Write a message…', style: { maxWidth: 420 } },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Autoresize: Story = { args: { autoresize: true, rows: 2, maxRows: 6 } };
export const WithError: Story = { args: { error: 'Write at least 20 characters.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Sent on Monday.' } };
