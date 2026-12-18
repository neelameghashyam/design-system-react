import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, type CalendarProps } from './Calendar';

const meta: Meta<CalendarProps> = {
  title: 'Molecules/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  args: { defaultValue: '2026-01-15' },
};

export default meta;
type Story = StoryObj<CalendarProps>;

export const Default: Story = {};
export const Range: Story = { args: { range: true, defaultValue: { start: '2026-01-12', end: '2026-01-18' }, months: 2 } };
export const Limited: Story = {
  args: { min: '2026-01-05', max: '2026-02-20', isDisabled: (date: string) => [0, 6].includes(new Date(date).getUTCDay()) },
};
export const German: Story = { args: { locale: 'de-DE' } };
export const Disabled: Story = { args: { disabled: true } };
