import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';

const meta = {
  title: 'Atoms/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '#', children: 'Read the guide' },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AlwaysUnderlined: Story = { args: { underline: 'always' } };
export const External: Story = { args: { href: 'https://example.com', external: true, children: 'Example site' } };
export const Disabled: Story = { args: { disabled: true } };

export const InText: Story = {
  render: () => (
    <p style={{ maxWidth: 480 }}>
      Every component follows the tokens. <Link href="#" underline="always">See how theming works</Link> to change the brand colour.
    </p>
  ),
};
