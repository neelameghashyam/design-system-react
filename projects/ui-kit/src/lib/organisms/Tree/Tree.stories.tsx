import type { Meta, StoryObj } from '@storybook/react-vite';
import { File, Folder } from 'lucide-react';
import { Tree, type TreeNode, type TreeProps } from './Tree';

const items: TreeNode[] = [
  {
    value: 'src',
    label: 'src',
    icon: Folder,
    children: [
      { value: 'src/components', label: 'components', icon: Folder, children: [{ value: 'src/components/Button.tsx', label: 'Button.tsx', icon: File }] },
      { value: 'src/index.ts', label: 'index.ts', icon: File },
    ],
  },
  { value: 'remote', label: 'remote (loads when opened)', icon: Folder, lazy: true },
  { value: 'package.json', label: 'package.json', icon: File },
  { value: 'secret', label: 'secret', icon: File, disabled: true },
];

const meta: Meta<TreeProps> = {
  title: 'Organisms/Tree',
  component: Tree,
  tags: ['autodocs'],
  args: {
    items,
    label: 'Files',
    defaultExpanded: ['src'],
    loadChildren: async (item: TreeNode) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return [{ value: `${item.value}/a.txt`, label: 'a.txt', icon: File }];
    },
  },
};

export default meta;
type Story = StoryObj<TreeProps>;

export const Default: Story = {};
export const Multiple: Story = { args: { multiple: true, defaultValue: ['package.json'] } };
