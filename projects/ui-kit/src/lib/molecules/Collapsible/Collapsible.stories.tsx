import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Collapsible } from './Collapsible';

const meta = {
  title: 'Molecules/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  args: { title: 'Advanced settings', children: <p>Proxy, timeouts and retries.</p> },
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const CustomTrigger: Story = { args: { trigger: <Button variant="outline">Show details</Button> } };
