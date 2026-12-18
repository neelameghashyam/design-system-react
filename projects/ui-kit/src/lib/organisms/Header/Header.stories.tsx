import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell } from 'lucide-react';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { Button } from '../../atoms/Button/Button';
import { Header } from './Header';

const meta = {
  title: 'Organisms/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    productName: 'Acme',
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Projects', href: '/projects' },
      { label: 'Team', href: '/team' },
    ],
    currentPath: '/projects',
    userName: 'Ada Lovelace',
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithActions: Story = {
  args: {
    actions: (
      <>
        <Button variant="ghost" square icon={Bell} aria-label="Notifications" />
        <Avatar name="Ada Lovelace" size="sm" />
      </>
    ),
  },
};
export const Mobile: Story = { globals: { viewport: { value: 'mobile1' } } };
