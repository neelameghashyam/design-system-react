import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd } from './Kbd';

const meta = {
  title: 'Atoms/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: { keys: ['mod', 'K'] },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shortcut: Story = {};
export const SingleKey: Story = { args: { keys: [], children: 'Esc' } };

export const InText: Story = {
  render: () => (
    <p>
      Press <Kbd keys={['mod', 'S']} /> to save, or <Kbd>Esc</Kbd> to close.
    </p>
  ),
};
