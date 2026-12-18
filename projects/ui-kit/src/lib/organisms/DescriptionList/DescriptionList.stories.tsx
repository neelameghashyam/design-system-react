import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../../atoms/Badge/Badge';
import { DescriptionList } from './DescriptionList';

const meta = {
  title: 'Organisms/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Order', value: '#10482' },
      { label: 'Status', value: <Badge variant="success">Paid</Badge> },
      { label: 'Customer', value: 'Ada Lovelace' },
      { label: 'Email', value: 'ada@example.com' },
      { label: 'Notes', value: null },
    ],
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TwoColumns: Story = { args: { columns: 2 } };
export const Vertical: Story = { args: { orientation: 'vertical', columns: 2 } };
