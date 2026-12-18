import { PanelLeft } from 'lucide-react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { NavigationItem } from '../../internal/navigation';
import { Tooltip } from '../../molecules/Tooltip/Tooltip';
import { NavigationMenu } from '../NavigationMenu/NavigationMenu';

type Slot = ReactNode | ((collapsed: boolean) => ReactNode);

export interface SidebarProps extends Omit<ComponentProps<'aside'>, 'title' | 'children'> {
  title?: string;
  /** Links. Use `children` for your own. */
  items?: NavigationItem[];
  /** The path of the current page, to mark its link. */
  currentPath?: string;
  /** Adds a button that narrows the sidebar to its icons. Needs `items`. */
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseLabel?: string;
  /** Above the links. A function gets whether it is collapsed. */
  header?: Slot;
  /** Below the links. */
  footer?: Slot;
  children?: ReactNode;
}

const render = (slot: Slot, collapsed: boolean) => (typeof slot === 'function' ? slot(collapsed) : slot);

/** A column of navigation at the side of an app, which can narrow to icons. */
export function Sidebar({
  title,
  items,
  currentPath,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  collapseLabel,
  header,
  footer,
  children,
  className,
  ...props
}: SidebarProps) {
  const text = useText({ title, collapseLabel }, { title: 'navigation', collapseLabel: 'showOnlyIcons' });
  const [isCollapsed, setCollapsed] = useControllableState({ value: collapsed, defaultValue: defaultCollapsed, onChange: onCollapsedChange });
  const narrow = collapsible && isCollapsed;
  const titleId = useId();

  return (
    <aside className={cx('cu-sidebar', narrow && 'cu-sidebar--collapsed', className)} aria-labelledby={titleId} {...props}>
      {header != null && <div className="cu-sidebar__header">{render(header, narrow)}</div>}
      <h2 id={titleId} className="cu-sidebar__title" hidden={narrow}>
        {text.title}
      </h2>
      <div className="cu-sidebar__content">
        {items && <NavigationMenu items={items} orientation="vertical" collapsed={narrow} currentPath={currentPath} label={text.title} />}
        {children != null && (
          <nav className="cu-sidebar__nav" aria-labelledby={titleId}>
            {children}
          </nav>
        )}
      </div>
      {footer != null && <div className="cu-sidebar__footer">{render(footer, narrow)}</div>}
      {collapsible && (
        <Tooltip content={text.collapseLabel} side="right">
          <button type="button" className="cu-control__button cu-sidebar__toggle" aria-label={text.collapseLabel} aria-pressed={narrow} onClick={() => setCollapsed(!isCollapsed)}>
            <Icon icon={PanelLeft} flip />
          </button>
        </Tooltip>
      )}
    </aside>
  );
}
