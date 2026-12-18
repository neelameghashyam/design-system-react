import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, type DatePickerProps } from './DatePicker';

const meta: Meta<DatePickerProps> = {
  title: 'Molecules/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { 'aria-label': 'Due date', defaultValue: '2026-01-31' },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<DatePickerProps>;

export const Default: Story = {};
export const Empty: Story = { args: { defaultValue: null } };
export const Range: Story = { args: { range: true, 'aria-label': 'Stay', defaultValue: { start: '2026-03-02', end: '2026-03-06' } } };
export const German: Story = { args: { locale: 'de-DE' } };
export const WithError: Story = { args: { error: 'Choose a day in the future.' } };
