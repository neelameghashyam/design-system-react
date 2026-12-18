import { Badge, Button, Card, DataTable, EmptyState, PageLayout, Progress, type DataTableColumn } from '@neelameghashyam/ui-kit-react';
import { Plus } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  owner: string;
  status: 'On track' | 'At risk' | 'Done';
  progress: number;
}

const projects: Project[] = [
  { id: 1, name: 'Website relaunch', owner: 'Ada', status: 'On track', progress: 64 },
  { id: 2, name: 'Mobile app', owner: 'Grace', status: 'At risk', progress: 31 },
  { id: 3, name: 'Design system', owner: 'Alan', status: 'Done', progress: 100 },
  { id: 4, name: 'Billing', owner: 'Katherine', status: 'On track', progress: 48 },
];

const variants = { 'On track': 'info', 'At risk': 'warning', Done: 'success' } as const;

const columns: DataTableColumn<Project>[] = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'status', label: 'Status', render: (row) => <Badge variant={variants[row.status]}>{row.status}</Badge> },
  { key: 'progress', label: 'Progress', sortable: true, width: '12rem', render: (row) => <Progress label={`${row.name} progress`} value={row.progress} size="sm" /> },
];

export function DashboardExample() {
  return (
    <PageLayout
      title="Projects"
      description="Everything your team is working on."
      breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Projects' }]}
      actions={<Button icon={Plus}>New project</Button>}
    >
      <div className="playground-grid">
        <Card title="Active" headingLevel={2}>
          <strong className="playground-stat">3</strong>
        </Card>
        <Card title="At risk" headingLevel={2}>
          <strong className="playground-stat">1</strong>
        </Card>
        <Card title="Done this month" headingLevel={2}>
          <strong className="playground-stat">1</strong>
        </Card>
      </div>
      <DataTable caption="All projects" columns={columns} rows={projects} rowKey="id" emptyText={<EmptyState title="No projects" size="sm" />} />
    </PageLayout>
  );
}
