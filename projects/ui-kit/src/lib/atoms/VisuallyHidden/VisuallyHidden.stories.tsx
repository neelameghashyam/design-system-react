import type { Meta, StoryObj } from '@storybook/react-vite';
import { VisuallyHidden } from './VisuallyHidden';

const meta = {
  title: 'Atoms/VisuallyHidden',
  component: VisuallyHidden,
  tags: ['autodocs'],
} satisfies Meta<typeof VisuallyHidden>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The text is there for screen readers, but takes no space on screen. */
export const Default: Story = {
  render: () => (
    <p>
      Visible text
      <VisuallyHidden> and text only screen readers read</VisuallyHidden>
    </p>
  ),
};
