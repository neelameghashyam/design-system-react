import { ChevronRight } from 'lucide-react';
import { Direction } from 'radix-ui';
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { Spinner } from '../../atoms/Spinner/Spinner';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';

export interface TreeNode {
  /** Has to be unique in the whole tree. */
  value: string;
  label: string;
  icon?: IconSource;
  disabled?: boolean;
  children?: TreeNode[];
  /** The children still have to be loaded, with `loadChildren`. */
  lazy?: boolean;
}

interface TreeBaseProps {
  items: TreeNode[];
  /** Values of the open items. Optional: the tree keeps track without it. */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Called once, the first time a `lazy` item opens. It closes again when this fails. */
  loadChildren?: (item: TreeNode) => Promise<TreeNode[]>;
  onLoadError?: (error: unknown, item: TreeNode) => void;
  /** What the tree contains, for screen readers. */
  label?: string;
  /** Content of one item, instead of its icon and label. */
  renderItem?: (item: TreeNode, state: { expanded: boolean; selected: boolean }) => ReactNode;
  className?: string;
}

export interface SingleTreeProps extends TreeBaseProps {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
}

export interface MultipleTreeProps extends TreeBaseProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type TreeProps = SingleTreeProps | MultipleTreeProps;

interface Row {
  node: TreeNode;
  level: number;
  parent: string | undefined;
  position: number;
  size: number;
  canOpen: boolean;
}

const toArray = (value: string | string[] | null | undefined) => (Array.isArray(value) ? value : value ? [value] : []);

/** Nested items that open and close, such as folders, with the keyboard of a file explorer. */
export function Tree(props: TreeProps) {
  const { items, expanded, defaultExpanded = [], onExpandedChange, loadChildren, onLoadError, label, renderItem, className } = props;
  const multiple = props.multiple === true;
  const dir = Direction.useDirection();
  const baseId = useId();
  const [selected, setSelected] = useControllableState<string[]>({
    value: props.value === undefined ? undefined : toArray(props.value),
    defaultValue: toArray(props.defaultValue),
    onChange: (next) => {
      if (props.multiple) props.onValueChange?.(next);
      else if (next[0]) props.onValueChange?.(next[0]);
    },
  });
  const [open, setOpen] = useControllableState({ value: expanded, defaultValue: defaultExpanded, onChange: onExpandedChange });
  const [loaded, setLoaded] = useState(() => new Map<string, TreeNode[]>());
  const [loading, setLoading] = useState(() => new Set<string>());

  const childrenOf = (node: TreeNode) => node.children ?? (node.lazy ? loaded.get(node.value) : undefined);

  const rows: Row[] = [];
  const walk = (nodes: TreeNode[], level: number, parent: string | undefined) =>
    nodes.forEach((node, index) => {
      const children = childrenOf(node);
      const canOpen = children ? children.length > 0 : !!node.lazy;
      rows.push({ node, level, parent, position: index + 1, size: nodes.length, canOpen });
      if (canOpen && open.includes(node.value) && children) walk(children, level + 1, node.value);
    });
  walk(items, 1, undefined);

  const [focused, setFocused] = useState<string | undefined>(undefined);
  const current = rows.find((row) => row.node.value === focused) ?? rows.find((row) => selected.includes(row.node.value)) ?? rows[0];
  const moveFocus = useRef(false);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    list.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [focused]);

  const focus = (value: string) => {
    moveFocus.current = true;
    setFocused(value);
  };

  const toggle = async (node: TreeNode, to = !open.includes(node.value)) => {
    setOpen(to ? [...open, node.value] : open.filter((value) => value !== node.value));
    if (!to || !node.lazy || node.children || loaded.has(node.value) || loading.has(node.value)) return;
    setLoading((previous) => new Set(previous).add(node.value));
    try {
      const children = (await loadChildren?.(node)) ?? [];
      setLoaded((previous) => new Map(previous).set(node.value, children));
    } catch (error) {
      setOpen((previous) => previous.filter((value) => value !== node.value));
      onLoadError?.(error, node);
    } finally {
      setLoading((previous) => {
        const next = new Set(previous);
        next.delete(node.value);
        return next;
      });
    }
  };

  const select = (node: TreeNode) => {
    if (node.disabled) return;
    if (multiple) setSelected(selected.includes(node.value) ? selected.filter((value) => value !== node.value) : [...selected, node.value]);
    else setSelected([node.value]);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!current) return;
    const index = rows.indexOf(current);
    const isOpen = open.includes(current.node.value);
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    const actions: Record<string, () => void> = {
      ArrowDown: () => rows[index + 1] && focus(rows[index + 1]!.node.value),
      ArrowUp: () => rows[index - 1] && focus(rows[index - 1]!.node.value),
      Home: () => focus(rows[0]!.node.value),
      End: () => focus(rows[rows.length - 1]!.node.value),
      [forward]: () => {
        if (current.canOpen && !isOpen) void toggle(current.node, true);
        else if (isOpen && rows[index + 1]?.parent === current.node.value) focus(rows[index + 1]!.node.value);
      },
      [backward]: () => {
        if (current.canOpen && isOpen) void toggle(current.node, false);
        else if (current.parent) focus(current.parent);
      },
      Enter: () => select(current.node),
      ' ': () => select(current.node),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    <ul ref={list} role="tree" className={cx('cu-tree', className)} aria-label={label} aria-multiselectable={multiple || undefined} onKeyDown={onKeyDown}>
      {rows.map((row) => {
        const { node } = row;
        const isOpen = row.canOpen && open.includes(node.value);
        const isSelected = selected.includes(node.value);
        const isLoading = loading.has(node.value);
        return (
          // Keys are handled by the tree as a whole, for the focused item.
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events
          <li
            key={node.value}
            id={`${baseId}-${node.value}`}
            role="treeitem"
            className="cu-tree__item"
            style={{ '--cu-tree-level': row.level - 1 } as CSSProperties}
            tabIndex={node.value === current?.node.value ? 0 : -1}
            aria-level={row.level}
            aria-setsize={row.size}
            aria-posinset={row.position}
            aria-expanded={row.canOpen ? isOpen : undefined}
            aria-selected={multiple ? isSelected : isSelected || undefined}
            aria-disabled={node.disabled || undefined}
            aria-busy={isLoading || undefined}
            data-selected={isSelected ? '' : undefined}
            data-disabled={node.disabled ? '' : undefined}
            onClick={() => {
              setFocused(node.value);
              select(node);
              if (row.canOpen) void toggle(node);
            }}
          >
            {isLoading ? (
              <Spinner size="sm" className="cu-tree__toggle" />
            ) : row.canOpen ? (
              <Icon icon={ChevronRight} size="sm" flip className={cx('cu-tree__toggle', isOpen && 'cu-tree__toggle--open')} />
            ) : (
              <span className="cu-tree__toggle" />
            )}
            {renderItem ? (
              renderItem(node, { expanded: isOpen, selected: isSelected })
            ) : (
              <>
                {renderIcon(node.icon, 'sm')}
                <span className="cu-tree__label">{node.label}</span>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
