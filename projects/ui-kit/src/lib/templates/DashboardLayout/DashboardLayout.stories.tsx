import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Button } from '../../atoms/Button/Button';
import { Card } from '../../atoms/Card/Card';
import { DataTable } from '../../organisms/DataTable/DataTable';
import { Footer } from '../../organisms/Footer/Footer';
import { Header } from '../../organisms/Header/Header';
import { navigationItems } from '../../organisms/NavigationMenu/NavigationMenu.stories';
import { Sidebar } from '../../organisms/Sidebar/Sidebar';
import { PageLayout } from '../PageLayout/PageLayout';
import { DashboardLayout } from './DashboardLayout';

const meta = {
  title: 'Templates/DashboardLayout',
  component: DashboardLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    header: <Header productName="Acme" userName="Ada Lovelace" />,
    sidebar: <Sidebar items={navigationItems} currentPath="/projects" collapsible />,
    footer: <Footer companyName="Acme" year={2026} />,
    children: (
      <PageLayout
        title="Projects"
        description="Everything your team is working on."
        breadcrumb={[{ label: 'Home', href: '#' }, { label: 'Projects' }]}
        actions={<Button icon={Plus}>New project</Button>}
      >
        <DataTable
          caption="Projects"
          rowKey="id"
          columns={[
            { key: 'name', label: 'Name', sortable: true },
            { key: 'owner', label: 'Owner' },
            { key: 'updated', label: 'Updated', align: 'end' },
          ]}
          rows={[
            { id: 1, name: 'Website', owner: 'Ada', updated: 'Today' },
            { id: 2, name: 'Mobile app', owner: 'Grace', updated: 'Yesterday' },
            { id: 3, name: 'Design system', owner: 'Alan', updated: 'Last week' },
          ]}
        />
      </PageLayout>
    ),
    aside: <Card title="Tips" headingLevel={2}>Press Ctrl+K to search anything.</Card>,
  },
} satisfies Meta<typeof DashboardLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutAside: Story = { args: { aside: undefined } };
