import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './Progress';

const meta = {
  title: 'Atoms/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { label: 'Upload', value: 60, style: { maxWidth: 360 } },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { showValue: true } };
export const Indeterminate: Story = { args: { value: undefined } };

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Progress label="Primary" value={30} />
      <Progress label="Success" value={100} variant="success" />
      <Progress label="Warning" value={80} variant="warning" size="lg" />
      <Progress label="Danger" value={95} variant="danger" size="sm" />
    </div>
  ),
};
