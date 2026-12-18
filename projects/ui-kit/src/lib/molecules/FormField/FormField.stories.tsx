import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from '../../atoms/Switch/Switch';
import { Textarea } from '../../atoms/Textarea/Textarea';
import { FormField } from './FormField';

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: { label: 'Email', name: 'email', type: 'email', placeholder: 'you@example.com', hint: 'We never share it.' },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { required: true, description: 'Where we send receipts.' } };
export const WithError: Story = { args: { defaultValue: 'ada@', error: 'Enter a complete email address.' } };
export const AnyControl: Story = { args: { label: 'About you', hint: 'A few sentences.', children: <Textarea rows={3} /> } };
export const Horizontal: Story = {
  args: { label: 'Notifications', description: 'Emails about activity in your projects.', orientation: 'horizontal', children: <Switch /> },
};
