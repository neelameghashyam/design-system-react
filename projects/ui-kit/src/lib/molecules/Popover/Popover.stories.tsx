import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Popover } from './Popover';

const meta = {
  title: 'Molecules/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: {
    trigger: <Button variant="outline">Share</Button>,
    'aria-label': 'Share',
    children: (close: () => void) => (
      <div style={{ display: 'grid', gap: 12 }}>
        <p style={{ margin: 0 }}>Anyone with the link can view this project.</p>
        <Button size="sm" onClick={close}>
          Copy link
        </Button>
      </div>
    ),
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
