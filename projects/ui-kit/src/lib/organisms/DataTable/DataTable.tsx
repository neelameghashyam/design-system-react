import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown } from 'lucide-react';
import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { Icon } from '../../atoms/Icon/Icon';
import { Skeleton } from '../../atoms/Skeleton/Skeleton';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { useControllableState } from '../../hooks/useControllableState';
import { useMessages } from '../../provider/context';
import { cx } from '../../internal/cx';
import { warn } from '../../internal/warn';
import { Pagination } from '../../molecules/Pagination/Pagination';

/** Identifies a row: the value of its `rowKey` field. */
export type RowKey = string | number;

export interface DataTableColumn<Row> {
  key: string;
  label: ReactNode;
  /** Renders the cell, instead of the row's value for `key`. */
  render?: (row: Row) => ReactNode;
  /** Lets people sort by this column by clicking its heading. */
  sortable?: boolean;
  /** Any CSS width. */
  width?: string;
  align?: 'start' | 'center' | 'end';
  hidden?: boolean;
}

export interface DataTableSort {
  key: string;
  descending: boolean;
}

/** Texts for screen readers. Each one defaults to the app's messages. */
export interface DataTableLabels {
  selectAll: string;
  select: (row: string) => string;
  expand: (row: string) => string;
  actions: string;
  loading: string;
}

export interface DataTableProps<Row extends object> {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  /** Field that identifies a row. Needed for selecting and expanding. */
  rowKey?: keyof Row & string;
  /** What the table shows. */
  caption?: ReactNode;
  emptyText?: ReactNode;
  loading?: boolean;
  /** The app sorts and pages, usually on a server. `rows` is then one page. */
  manual?: boolean;
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Splits the rows into pages. */
  pageSize?: number;
  /** Starts at 1. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** How many rows there are in all, when `manual`. */
  total?: number;
  /** Adds checkboxes. Shift-click selects a run of rows. */
  selectable?: boolean;
  /** Keys of the selected rows. */
  selected?: RowKey[];
  defaultSelected?: RowKey[];
  onSelectedChange?: (selected: RowKey[]) => void;
  /** More about a row. Adds a button that shows and hides it. */
  renderExpanded?: (row: Row) => ReactNode;
  /** Buttons or a menu at the end of each row. */
  renderActions?: (row: Row) => ReactNode;
  /** Any CSS height. The rows scroll under a fixed heading when they don't fit. */
  maxHeight?: string;
  labels?: Partial<DataTableLabels>;
  className?: string;
  style?: CSSProperties;
}

const SORT_ICONS = { none: ArrowUpDown, ascending: ArrowUp, descending: ArrowDown } as const;

function compare(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

/** Rows of data with sorting, pages, selection and details, or one page from a server with `manual`. */
export function DataTable<Row extends object>({
  columns,
  rows,
  rowKey,
  caption,
  emptyText,
  loading = false,
  manual = false,
  sort,
  defaultSort = null,
  onSortChange,
  pageSize,
  page,
  defaultPage = 1,
  onPageChange,
  total,
  selectable = false,
  selected,
  defaultSelected = [],
  onSelectedChange,
  renderExpanded,
  renderActions,
  maxHeight,
  labels,
  className,
  style,
}: DataTableProps<Row>) {
  const baseId = useId();
  const messages = useMessages();
  const text: DataTableLabels = {
    selectAll: messages.selectAllRows,
    select: messages.selectRow,
    expand: messages.rowDetails,
    actions: messages.actions,
    loading: messages.loadingRows,
    ...labels,
  };
  const visible = columns.filter((column) => !column.hidden);
  const value = (row: Row, key: string) => (row as Record<string, unknown>)[key];

  useEffect(() => {
    if (!rowKey && (selectable || renderExpanded)) warn('DataTable', 'set `rowKey`, or a row loses its selection and details when the rows change.');
  }, [rowKey, selectable, renderExpanded]);

  // Sorting ----------------------------------------------------------------------
  const [sortState, setSort] = useControllableState({ value: sort, defaultValue: defaultSort, onChange: onSortChange });
  const activeSort = columns.find((column) => column.key === sortState?.key)?.sortable ? sortState : null;

  const sortedRows =
    !activeSort || manual
      ? rows
      : [...rows].sort((rowA, rowB) => {
          const a = value(rowA, activeSort.key);
          const b = value(rowB, activeSort.key);
          // Missing values go last in either direction.
          if (a == null || b == null) return Number(a == null) - Number(b == null);
          return activeSort.descending ? compare(b, a) : compare(a, b);
        });

  const ariaSort = (column: DataTableColumn<Row>) => {
    if (!column.sortable) return undefined;
    if (activeSort?.key !== column.key) return 'none';
    return activeSort.descending ? 'descending' : 'ascending';
  };

  // Paging -----------------------------------------------------------------------
  const [pageState, setPage] = useControllableState({ value: page, defaultValue: defaultPage, onChange: onPageChange });
  const count = manual ? (total ?? rows.length) : rows.length;
  const pageCount = Math.max(1, Math.ceil(count / (pageSize ?? Infinity)));
  // Rows can disappear, and the page people are on with them.
  const currentPage = Math.min(pageState, pageCount);
  const shownRows = !pageSize || manual ? sortedRows : sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  /** Ascending, then descending, then back to the original order. */
  const toggleSort = (key: string) => {
    const current = activeSort?.key === key ? activeSort : null;
    setSort(current?.descending ? null : { key, descending: !!current });
    if (pageSize) setPage(1);
  };

  // Rows -------------------------------------------------------------------------
  const keyOf = (row: Row, index: number): RowKey => (rowKey ? (row[rowKey] as RowKey) : index);
  /** The first column usually names the row. */
  const nameOf = (row: Row) => String(value(row, visible[0]?.key ?? '') ?? '');
  const columnCount = visible.length + Number(selectable) + Number(!!renderExpanded) + Number(!!renderActions);

  const [selectedState, setSelectedState] = useControllableState({ value: selected, defaultValue: defaultSelected, onChange: onSelectedChange });
  const selectedKeys = new Set(selectedState);
  const shownKeys = shownRows.map(keyOf);
  const selectedCount = shownKeys.filter((key) => selectedKeys.has(key)).length;
  const allSelected = selectedCount > 0 && selectedCount === shownKeys.length;

  const setSelected = (keys: RowKey[], on: boolean) => {
    const next = new Set(selectedKeys);
    for (const key of keys) {
      if (on) next.add(key);
      else next.delete(key);
    }
    setSelectedState([...next]);
  };

  // Shift selects everything between this row and the last one clicked.
  const lastKey = useRef<RowKey | undefined>(undefined);
  const withShift = useRef(false);
  const selectRow = (index: number, on: boolean) => {
    const last = withShift.current && lastKey.current !== undefined ? shownKeys.indexOf(lastKey.current) : -1;
    const [from, to] = last < 0 ? [index, index] : [Math.min(last, index), Math.max(last, index)];
    lastKey.current = shownKeys[index];
    setSelected(shownKeys.slice(from, to + 1), on);
  };

  const [expanded, setExpanded] = useState(() => new Set<RowKey>());
  const toggleExpanded = (key: RowKey) =>
    setExpanded((previous) => {
      const next = new Set(previous);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <div className={cx('cu-data-table', className)} style={style}>
      {/* Scrolls, so it has to be reachable with the keyboard. */}
      <div
        className={cx('cu-table-wrap', maxHeight && 'cu-table-wrap--fixed')}
        style={{ maxHeight }}
        {...(maxHeight ? { tabIndex: 0, role: 'region', 'aria-label': typeof caption === 'string' ? caption : undefined } : {})}
      >
        <table className={cx('cu-table', loading && 'cu-table--loading')} aria-busy={loading || undefined}>
          {caption && <caption>{caption}</caption>}
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className="cu-table__control">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={selectedCount > 0 && !allSelected}
                    disabled={!shownRows.length}
                    aria-label={text.selectAll}
                    onCheckedChange={(on) => setSelected(shownKeys, on)}
                  />
                </th>
              )}
              {renderExpanded && <td className="cu-table__control" />}
              {visible.map((column) => (
                <th key={column.key} scope="col" className={`cu-table__cell--${column.align ?? 'start'}`} style={{ width: column.width }} aria-sort={ariaSort(column)}>
                  {column.sortable ? (
                    <button type="button" className="cu-table__sort" onClick={() => toggleSort(column.key)}>
                      {column.label}
                      <Icon icon={SORT_ICONS[ariaSort(column) ?? 'none']} size="sm" />
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
              {renderActions && (
                <th scope="col" className="cu-table__control">
                  <VisuallyHidden>{text.actions}</VisuallyHidden>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading && !rows.length ? (
              Array.from({ length: pageSize ?? 5 }, (_, i) => (
                <tr key={i}>
                  {Array.from({ length: columnCount }, (_, j) => (
                    <td key={j}>
                      <Skeleton />
                    </td>
                  ))}
                </tr>
              ))
            ) : !rows.length ? (
              <tr>
                <td colSpan={columnCount} className="cu-table__empty">
                  {emptyText ?? messages.noData}
                </td>
              </tr>
            ) : null}
            {shownRows.map((row, index) => {
              const key = shownKeys[index]!;
              const isOpen = expanded.has(key);
              return (
                <Fragment key={key}>
                  <tr className={cx(selectedKeys.has(key) && 'cu-table__row--selected')}>
                    {selectable && (
                      <td className="cu-table__control">
                        <Checkbox
                          checked={selectedKeys.has(key)}
                          aria-label={text.select(nameOf(row))}
                          onClickCapture={(event) => (withShift.current = event.shiftKey)}
                          onCheckedChange={(on) => selectRow(index, on)}
                        />
                      </td>
                    )}
                    {renderExpanded && (
                      <td className="cu-table__control">
                        <button
                          type="button"
                          className="cu-control__button"
                          aria-label={text.expand(nameOf(row))}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? `${baseId}-${key}` : undefined}
                          onClick={() => toggleExpanded(key)}
                        >
                          <Icon icon={ChevronDown} size="sm" className="cu-table__chevron" />
                        </button>
                      </td>
                    )}
                    {visible.map((column) => (
                      <td key={column.key} className={`cu-table__cell--${column.align ?? 'start'}`}>
                        {column.render ? column.render(row) : (value(row, column.key) as ReactNode)}
                      </td>
                    ))}
                    {renderActions && <td className="cu-table__control">{renderActions(row)}</td>}
                  </tr>
                  {renderExpanded && isOpen && (
                    <tr id={`${baseId}-${key}`} className="cu-table__details">
                      <td colSpan={columnCount}>{renderExpanded(row)}</td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      <VisuallyHidden role="status">{loading ? text.loading : ''}</VisuallyHidden>
      {pageSize && pageCount > 1 && <Pagination className="cu-data-table__pages" page={currentPage} pageSize={pageSize} total={count} onPageChange={setPage} />}
    </div>
  );
}
