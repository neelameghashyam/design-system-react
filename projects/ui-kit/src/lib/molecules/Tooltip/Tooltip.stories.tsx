import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy } from 'lucide-react';
import { Button } from '../../atoms/Button/Button';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Molecules/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { content: 'Copies the link to the clipboard', children: <Button variant="outline" icon={Copy} square aria-label="Copy link" /> },
  decorators: [(Story) => <div style={{ padding: 48 }}>{Story()}</div>],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnTheSide: Story = { args: { side: 'right' } };
