import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputNumber } from './InputNumber';

const meta = {
  title: 'Molecules/InputNumber',
  component: InputNumber,
  tags: ['autodocs'],
  args: { 'aria-label': 'Guests', defaultValue: 2, min: 1, max: 10, style: { maxWidth: 200 } },
} satisfies Meta<typeof InputNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Currency: Story = {
  args: { 'aria-label': 'Price', defaultValue: 1234.5, min: 0, max: undefined, step: 0.5, locale: 'de-DE', format: { style: 'currency', currency: 'EUR' } },
};
export const Empty: Story = { args: { defaultValue: null, placeholder: 'How many?' } };
