import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../../atoms/Link/Link';
import { Footer } from './Footer';

const meta = {
  title: 'Organisms/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    companyName: 'Acme',
    year: 2026,
    links: (
      <>
        <Link href="#privacy">Privacy</Link>
        <Link href="#terms">Terms</Link>
        <Link href="#status">Status</Link>
      </>
    ),
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
