import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { FieldGroup } from './FieldGroup';

const meta = {
  title: 'Molecules/FieldGroup',
  component: FieldGroup,
  tags: ['autodocs'],
  args: { 'aria-label': 'Invite' },
} satisfies Meta<typeof FieldGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputWithButton: Story = {
  render: (args) => (
    <FieldGroup {...args}>
      <Input aria-label="Email" placeholder="you@example.com" />
      <Button>Invite</Button>
    </FieldGroup>
  ),
};

export const Buttons: Story = {
  render: () => (
    <FieldGroup aria-label="View">
      <Button variant="outline">Day</Button>
      <Button variant="outline">Week</Button>
      <Button variant="outline">Month</Button>
    </FieldGroup>
  ),
};
