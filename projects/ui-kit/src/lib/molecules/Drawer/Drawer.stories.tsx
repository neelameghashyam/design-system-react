import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Drawer } from './Drawer';

const meta = {
  title: 'Molecules/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: {
    trigger: <Button variant="outline">Filters</Button>,
    title: 'Filters',
    children: <p style={{ margin: 0 }}>Status, owner and date.</p>,
    footer: (close: () => void) => <Button onClick={close}>Apply</Button>,
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const End: Story = {};
export const Start: Story = { args: { side: 'start' } };
export const Bottom: Story = { args: { side: 'bottom', size: 'sm' } };
export const Open: Story = { args: { defaultOpen: true } };
