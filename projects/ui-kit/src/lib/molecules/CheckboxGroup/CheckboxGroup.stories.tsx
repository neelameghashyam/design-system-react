import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from '../FormField/FormField';
import { CheckboxGroup } from './CheckboxGroup';

const items = [
  { value: 'email', label: 'Email', description: 'A summary every Monday' },
  { value: 'sms', label: 'Text message' },
  { value: 'push', label: 'Push notification', disabled: true },
];

const meta = {
  title: 'Molecules/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  args: { items, defaultValue: ['email'], 'aria-label': 'Notifications' },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const InFormField: Story = {
  render: () => (
    <FormField label="Notify me by" error="Choose at least one.">
      <CheckboxGroup items={items} />
    </FormField>
  ),
};
