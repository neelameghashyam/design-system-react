import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchX } from 'lucide-react';
import { Button } from '../../atoms/Button/Button';
import { EmptyState } from './EmptyState';

const meta = {
  title: 'Organisms/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: { title: 'No projects yet', description: 'Projects you create or join show up here.', action: <Button>New project</Button> },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoResults: Story = { args: { icon: SearchX, title: 'No results', description: 'Try other words, or fewer filters.', action: undefined, size: 'sm' } };
