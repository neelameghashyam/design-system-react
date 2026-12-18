import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from './Stepper';

const meta = {
  title: 'Molecules/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: {
    defaultValue: 1,
    items: [
      { title: 'Account', description: 'Email and password' },
      { title: 'Profile', description: 'Name and photo' },
      { title: 'Billing', description: 'Plan and payment' },
      { title: 'Done' },
    ],
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const WithError: Story = {
  args: { defaultValue: 2, items: [{ title: 'Account' }, { title: 'Profile', error: true }, { title: 'Billing' }, { title: 'Done' }] },
};
export const Narrow: Story = { decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>] };
