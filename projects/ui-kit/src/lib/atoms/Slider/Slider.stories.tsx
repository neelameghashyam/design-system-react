import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';

const meta = {
  title: 'Atoms/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: { 'aria-label': 'Volume', defaultValue: 40, style: { maxWidth: 360 } },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { showValue: true, format: (value: number) => `${value} km`, 'aria-label': 'Distance', max: 50, step: 5, defaultValue: 15 } };
export const Disabled: Story = { args: { disabled: true } };
