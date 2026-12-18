import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { ConfirmDialog } from './ConfirmDialog';

const meta = {
  title: 'Molecules/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  args: { open: true, title: 'Publish the changes?', description: 'Everyone on the team will see them.' },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Danger: Story = { args: { title: 'Delete this project?', description: 'This cannot be undone.', danger: true, confirmLabel: 'Delete' } };
export const Busy: Story = { args: { loading: true } };

function InteractiveDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete project
      </Button>
      <ConfirmDialog open={open} onOpenChange={setOpen} danger title="Delete this project?" confirmLabel="Delete" onConfirm={() => setOpen(false)} />
    </>
  );
}

export const Interactive: Story = { args: { open: false }, render: () => <InteractiveDemo /> };
