import {
  Badge,
  Button,
  DataTable,
  DescriptionList,
  EmptyState,
  Footer,
  Header,
  NavigationMenu,
  PageLayout,
  Sidebar,
  Timeline,
  Tree,
  type DataTableColumn,
} from '@neelameghashyam/ui-kit-react';
import { File, Folder, FolderKanban, House, Users } from 'lucide-react';
import { Section } from '../Section';

interface Invoice {
  id: string;
  customer: string;
  amount: number;
  status: 'Paid' | 'Due';
}

const invoices: Invoice[] = Array.from({ length: 14 }, (_, i) => ({
  id: `INV-${1040 + i}`,
  customer: ['Acme', 'Globex', 'Initech', 'Umbrella'][i % 4]!,
  amount: 120 + ((i * 37) % 400),
  status: i % 3 === 0 ? 'Due' : 'Paid',
}));

const columns: DataTableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', sortable: true },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, align: 'end', render: (row) => `€ ${row.amount.toFixed(2)}` },
  { key: 'status', label: 'Status', render: (row) => <Badge variant={row.status === 'Paid' ? 'success' : 'warning'}>{row.status}</Badge> },
];

const nav = [
  { label: 'Home', href: '#/', icon: House },
  { label: 'Projects', href: '#/organisms', icon: FolderKanban },
  { label: 'Team', href: '#/team', icon: Users },
];

export function OrganismsPage() {
  return (
    <PageLayout title="Organisms" breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Organisms' }]}>
      <Section title="DataTable">
        <DataTable caption="Invoices" columns={columns} rows={invoices} rowKey="id" pageSize={5} selectable renderExpanded={(row) => `${row.customer} owes € ${row.amount}.`} />
      </Section>
      <Section title="Header, NavigationMenu and Footer">
        <div className="playground-stack playground-frame">
          <Header productName="Acme" items={nav} currentPath="#/organisms" userName="Ada Lovelace" />
          <NavigationMenu items={nav} label="Example" currentPath="#/organisms" />
          <Footer companyName="Acme" />
        </div>
      </Section>
      <Section title="Sidebar and Tree">
        <div className="playground-row playground-frame" style={{ height: 320, alignItems: 'stretch' }}>
          <Sidebar title="Workspace" items={nav} currentPath="#/organisms" collapsible />
          <Tree
            label="Files"
            defaultExpanded={['src']}
            items={[
              { value: 'src', label: 'src', icon: Folder, children: [{ value: 'src/app.tsx', label: 'app.tsx', icon: File }] },
              { value: 'package.json', label: 'package.json', icon: File },
            ]}
          />
        </div>
      </Section>
      <Section title="DescriptionList and Timeline">
        <DescriptionList
          columns={2}
          items={[
            { label: 'Customer', value: 'Acme' },
            { label: 'Plan', value: 'Team' },
            { label: 'Seats', value: 12 },
            { label: 'Renews', value: 'Jan 1, 2027' },
          ]}
        />
        <Timeline
          items={[
            { title: 'Invoice sent', time: 'Dec 1', status: 'info', statusLabel: 'sent' },
            { title: 'Paid', time: 'Dec 3', status: 'success', statusLabel: 'done' },
          ]}
        />
      </Section>
      <Section title="EmptyState">
        <EmptyState title="No invoices yet" description="Invoices you send show up here." action={<Button>New invoice</Button>} />
      </Section>
    </PageLayout>
  );
}
