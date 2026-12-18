import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Modal } from './Modal';

const meta = {
  title: 'Molecules/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: {
    trigger: <Button>Invite people</Button>,
    title: 'Invite people',
    description: 'They get an email with a link to join.',
    children: <p style={{ margin: 0 }}>Everyone you invite can see all projects of the team.</p>,
    footer: (close: () => void) => (
      <>
        <Button variant="ghost" onClick={close}>
          Cancel
        </Button>
        <Button onClick={close}>Send invites</Button>
      </>
    ),
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const NotDismissible: Story = { args: { dismissible: false } };
export const Large: Story = { args: { size: 'lg' } };
