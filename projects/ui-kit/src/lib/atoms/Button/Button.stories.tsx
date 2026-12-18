import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, Download, Plus, Trash2 } from 'lucide-react';
import { Button } from './Button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save changes' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } as const;

export const Primary: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={row}>
      {(['primary', 'secondary', 'outline', 'soft', 'ghost', 'link', 'danger'] as const).map((variant) => (
        <Button key={variant} variant={variant}>
          {variant[0]!.toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};

export const SizesAndBlock: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <div style={row}>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <Button block>Full width</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={row}>
      <Button icon={Plus}>New project</Button>
      <Button variant="outline" trailingIcon={ArrowRight}>
        Continue
      </Button>
      <Button variant="ghost" square icon={Download} aria-label="Download" />
      <Button variant="danger" icon={Trash2}>
        Delete
      </Button>
    </div>
  ),
};

export const Loading: Story = { args: { loading: true, children: 'Saving' } };
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = { args: { href: '#', children: 'Go to the dashboard', variant: 'outline' } };
