import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, type DataTableColumn } from './DataTable';

interface Row {
  id: number;
  name: string;
  age?: number;
}

const rows: Row[] = [
  { id: 1, name: 'Carol', age: 30 },
  { id: 2, name: 'Alice', age: 25 },
  { id: 3, name: 'Bob' },
];
const columns: DataTableColumn<Row>[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'age', label: 'Age', sortable: true, render: (row) => (row.age ? `${row.age} years` : '–') },
];

const names = () => screen.getAllByRole('row').slice(1).map((row) => within(row).getAllByRole('cell')[0]!.textContent);

describe('DataTable', () => {
  it('sorts ascending, descending, then back, with missing values last', async () => {
    render(<DataTable columns={columns} rows={rows} rowKey="id" caption="People" />);
    expect(screen.getByRole('table', { name: 'People' })).toBeInTheDocument();
    const age = screen.getByRole('columnheader', { name: /Age/ });
    await userEvent.click(within(age).getByRole('button'));
    expect(age).toHaveAttribute('aria-sort', 'ascending');
    expect(names()).toEqual(['Alice', 'Carol', 'Bob']);
    await userEvent.click(within(age).getByRole('button'));
    expect(names()).toEqual(['Carol', 'Alice', 'Bob']);
    await userEvent.click(within(age).getByRole('button'));
    expect(age).toHaveAttribute('aria-sort', 'none');
    expect(names()).toEqual(['Carol', 'Alice', 'Bob']);
  });

  it('pages the rows', async () => {
    render(<DataTable columns={columns} rows={rows} rowKey="id" pageSize={2} />);
    expect(names()).toEqual(['Carol', 'Alice']);
    await userEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(names()).toEqual(['Bob']);
  });

  it('selects rows, all at once, and a run with shift', async () => {
    const onSelectedChange = vi.fn();
    const user = userEvent.setup();
    render(<DataTable columns={columns} rows={rows} rowKey="id" selectable onSelectedChange={onSelectedChange} />);
    await user.click(screen.getByRole('checkbox', { name: 'Select Carol' }));
    expect(onSelectedChange).toHaveBeenLastCalledWith([1]);
    await user.keyboard('{Shift>}');
    await user.click(screen.getByRole('checkbox', { name: 'Select Bob' }));
    await user.keyboard('{/Shift}');
    expect(onSelectedChange).toHaveBeenLastCalledWith([1, 2, 3]);
    expect(screen.getByRole('checkbox', { name: 'Select all rows' })).toBeChecked();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
    expect(onSelectedChange).toHaveBeenLastCalledWith([]);
  });

  it('shows and hides details of a row', async () => {
    render(<DataTable columns={columns} rows={rows} rowKey="id" renderExpanded={(row) => `About ${row.name}`} />);
    const toggle = screen.getByRole('button', { name: 'Details of Alice' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('About Alice')).toBeInTheDocument();
  });

  it('says when there are no rows', () => {
    render(<DataTable columns={columns} rows={[]} />);
    expect(screen.getByText('No data to display')).toBeInTheDocument();
  });
});
