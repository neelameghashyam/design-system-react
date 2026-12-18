import type { Meta, StoryObj } from '@storybook/react-vite';
import { Globe } from 'lucide-react';
import { FormField } from '../FormField/FormField';
import { Select, type SelectProps } from './Select';

const items = [
  { label: 'Europe', items: [{ value: 'de', label: 'Germany' }, { value: 'fr', label: 'France' }, { value: 'nl', label: 'Netherlands' }] },
  { label: 'Asia', items: [{ value: 'in', label: 'India' }, { value: 'jp', label: 'Japan', disabled: true }] },
];

const meta: Meta<SelectProps> = {
  title: 'Molecules/Select',
  component: Select,
  tags: ['autodocs'],
  args: { items, 'aria-label': 'Country' },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<SelectProps>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: 'fr', icon: Globe } };
export const Multiple: Story = { args: { multiple: true, defaultValue: ['de', 'in'] } };
export const WithError: Story = { args: { error: 'Choose a country.' } };
export const InFormField: Story = {
  render: () => (
    <FormField label="Country" hint="Where you pay taxes.">
      <Select items={items} />
    </FormField>
  ),
};
