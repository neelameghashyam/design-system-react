import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

const meta = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { total: 240, defaultPage: 6 },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FewPages: Story = { args: { total: 42, defaultPage: 1 } };
export const AsLinks: Story = { args: { getHref: (page) => `#page-${page}` } };
export const Medium: Story = { args: { size: 'md', siblings: 2 } };
