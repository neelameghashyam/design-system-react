import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { useToast } from './toast';
import { Toaster } from './Toaster';

const meta = {
  title: 'Organisms/Toaster',
  component: Toaster,
  tags: ['autodocs'],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const toast = useToast();
  const save = () => {
    const id = toast.add({ title: 'Saving…', duration: Infinity });
    setTimeout(() => toast.update(id, { title: 'Saved', variant: 'success', duration: 5000 }), 1200);
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast.add({ title: 'Invitation sent', description: 'Ada will get an email.', variant: 'success' })}>Success</Button>
      <Button variant="outline" onClick={() => toast.add({ title: 'Could not save', description: 'Check your connection.', variant: 'danger', action: { label: 'Try again', onClick: save } })}>
        Error with action
      </Button>
      <Button variant="outline" onClick={save}>
        Updated toast
      </Button>
      <Button variant="ghost" onClick={() => toast.remove()}>
        Close all
      </Button>
    </div>
  );
}

export const Default: Story = {
  render: (args) => (
    <>
      <Demo />
      <Toaster {...args} />
    </>
  ),
};
export const TopCenter: Story = { ...Default, args: { position: 'top-center' } };
