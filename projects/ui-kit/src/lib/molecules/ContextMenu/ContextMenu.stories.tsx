import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContextMenu } from './ContextMenu';

const meta = {
  title: 'Molecules/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  args: {
    items: [{ label: 'Open' }, { label: 'Rename' }, { items: [{ label: 'Delete', danger: true }] }],
    children: (
      <div style={{ display: 'grid', placeItems: 'center', height: 160, border: '2px dashed var(--color-border)', borderRadius: 8, color: 'var(--color-text-muted)' }}>
        Right-click here
      </div>
    ),
  },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
