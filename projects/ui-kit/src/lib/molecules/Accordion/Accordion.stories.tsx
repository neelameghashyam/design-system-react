import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';

const meta = {
  title: 'Molecules/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  args: {
    items: [
      { value: 'billing', title: 'How does billing work?', content: 'You pay monthly, and can cancel any time.' },
      { value: 'team', title: 'Can I invite my team?', content: 'Yes: every plan includes unlimited members.' },
      { value: 'export', title: 'Can I export my data?', content: 'Export everything as CSV from the settings.' },
      { value: 'legacy', title: 'Legacy plans', content: 'No longer offered.', disabled: true },
    ],
    defaultValue: ['billing'],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Multiple: Story = { args: { multiple: true, defaultValue: ['billing', 'team'] } };
