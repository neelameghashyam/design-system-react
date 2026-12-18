import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { DescriptionList } from '../../organisms/DescriptionList/DescriptionList';
import { PageLayout } from './PageLayout';

const meta = {
  title: 'Templates/PageLayout',
  component: PageLayout,
  tags: ['autodocs'],
  args: {
    title: 'Order #10482',
    description: 'Placed on March 10, 2026.',
    breadcrumb: [{ label: 'Home', href: '#' }, { label: 'Orders', href: '#orders' }, { label: '#10482' }],
    actions: (
      <>
        <Button variant="outline">Refund</Button>
        <Button>Ship</Button>
      </>
    ),
    children: (
      <DescriptionList
        items={[
          { label: 'Customer', value: 'Ada Lovelace' },
          { label: 'Total', value: '€ 128.00' },
        ]}
      />
    ),
  },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Narrow: Story = { args: { narrow: true } };
