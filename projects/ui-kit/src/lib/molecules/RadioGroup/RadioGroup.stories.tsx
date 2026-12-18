import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup } from './RadioGroup';

const meta = {
  title: 'Molecules/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Plan',
    defaultValue: 'team',
    items: [
      { value: 'free', label: 'Free', description: 'For trying things out' },
      { value: 'team', label: 'Team', description: 'For up to 20 people' },
      { value: 'enterprise', label: 'Enterprise', description: 'Talk to us', disabled: true },
    ],
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Cards: Story = { args: { variant: 'card', orientation: 'horizontal' } };
export const WithError: Story = { args: { defaultValue: undefined, error: 'Choose a plan.' } };
