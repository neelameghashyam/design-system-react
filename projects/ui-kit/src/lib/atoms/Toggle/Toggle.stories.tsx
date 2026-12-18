import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bold, Italic, Underline } from 'lucide-react';
import { Toggle } from './Toggle';

const meta = {
  title: 'Atoms/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: { icon: Bold, 'aria-label': 'Bold' },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Pressed: Story = { args: { defaultPressed: true } };
export const WithText: Story = { args: { children: 'Bold', 'aria-label': undefined } };

export const Toolbar: Story = {
  render: () => (
    <div role="toolbar" aria-label="Text style" style={{ display: 'flex', gap: 4 }}>
      <Toggle icon={Bold} aria-label="Bold" defaultPressed />
      <Toggle icon={Italic} aria-label="Italic" />
      <Toggle icon={Underline} aria-label="Underline" disabled />
    </div>
  ),
};
