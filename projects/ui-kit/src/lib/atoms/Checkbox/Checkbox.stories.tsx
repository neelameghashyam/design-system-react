import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Send me product updates' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Some selected" indeterminate />
      <Checkbox label="With a description" description="We send at most one email a month." />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const WithError: Story = { args: { label: 'I accept the terms', error: 'Accept the terms to continue.' } };
