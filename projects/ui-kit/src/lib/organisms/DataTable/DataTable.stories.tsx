import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { DataTable, type DataTableColumn, type RowKey } from './DataTable';

interface Person {
  id: number;
  name: string;
  role: string;
  status: 'Active' | 'Invited';
  joined: string;
}

const roles = ['Engineer', 'Designer', 'Manager', 'Writer'];
const rows: Person[] = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name: ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Margaret Hamilton', 'Dennis Ritchie'][i % 6]! + (i >= 6 ? ` ${Math.floor(i / 6) + 1}` : ''),
  role: roles[i % 4]!,
  status: i % 5 === 0 ? 'Invited' : 'Active',
  joined: `2026-0${(i % 9) + 1}-1${i % 9}`,
}));

const columns: DataTableColumn<Person>[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', render: (row) => <Badge variant={row.status === 'Active' ? 'success' : 'neutral'}>{row.status}</Badge> },
  { key: 'joined', label: 'Joined', sortable: true, align: 'end' },
];

const meta: Meta<typeof DataTable<Person>> = {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: { columns, rows: rows.slice(0, 6), rowKey: 'id', caption: 'Team members' },
};

export default meta;
type Story = StoryObj<typeof DataTable<Person>>;

export const Default: Story = {};
export const Paged: Story = { args: { rows, pageSize: 5 } };
export const Selectable: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState<RowKey[]>([2]);
    return <DataTable {...args} selectable selected={selected} onSelectedChange={setSelected} />;
  },
};
export const WithDetailsAndActions: Story = {
  args: {
    renderExpanded: (row) => `${row.name} joined on ${row.joined} as ${row.role.toLowerCase()}.`,
    renderActions: (row) => <Button variant="ghost" size="sm" square icon={Pencil} aria-label={`Edit ${row.name}`} />,
  },
};
export const FixedHeight: Story = { args: { rows, maxHeight: '16rem' } };
export const Loading: Story = { args: { rows: [], loading: true } };
export const Empty: Story = { args: { rows: [], emptyText: 'Nobody here yet.' } };
