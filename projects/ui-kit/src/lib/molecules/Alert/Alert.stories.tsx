import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Alert } from './Alert';

const meta = {
  title: 'Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Your trial ends in 3 days', description: 'Add a payment method to keep your projects.' },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 560 }}>
      <Alert variant="neutral" title="Neutral" description="Nothing to worry about." />
      <Alert variant="info" title="Info" description="A new version is available." />
      <Alert variant="success" title="Saved" description="Your changes are live." />
      <Alert variant="warning" title="Almost full" description="You have used 90% of your storage." />
      <Alert variant="danger" title="Payment failed" description="Check your card details." />
    </div>
  ),
};

export const WithActionsAndClose: Story = {
  args: {
    variant: 'warning',
    onClose: () => {},
    actions: (
      <>
        <Button size="sm">Add payment method</Button>
        <Button size="sm" variant="ghost">
          Later
        </Button>
      </>
    ),
  },
};
