import { Tabs as RadixTabs } from 'radix-ui';
import type { ReactNode } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { renderIcon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';

export interface TabItem {
  value: string;
  label: ReactNode;
  icon?: IconSource;
  /** A short text after the label, such as a count. */
  badge?: string | number;
  disabled?: boolean;
  content?: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  /** The open tab. Starts with the first one that isn't disabled. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'line' | 'pill';
  /** Keeps closed panels on the page, so what people typed there isn't lost. */
  keepMounted?: boolean;
  /** What the tabs are about, for screen readers. */
  label?: string;
  /** Renders a panel, instead of `item.content`. */
  renderPanel?: (item: TabItem) => ReactNode;
  className?: string;
}

/** Panels of content, one shown at a time, chosen by tabs above or beside them. */
export function Tabs({ items, value, defaultValue, onValueChange, orientation = 'horizontal', variant = 'line', keepMounted = false, label, renderPanel, className }: TabsProps) {
  const first = items.find((item) => !item.disabled)?.value ?? '';
  const [active, setActive] = useControllableState({ value, defaultValue: defaultValue ?? first, onChange: onValueChange });
  return (
    <RadixTabs.Root
      value={active}
      onValueChange={setActive}
      orientation={orientation}
      className={cx('cu-tabs', `cu-tabs--${orientation}`, `cu-tabs--${variant}`, className)}
    >
      <RadixTabs.List className="cu-tabs__list" aria-label={label}>
        {items.map((item) => (
          <RadixTabs.Trigger key={item.value} value={item.value} disabled={item.disabled} className="cu-tabs__tab">
            {renderIcon(item.icon)}
            {item.label}
            {item.badge !== undefined && <Badge size="sm">{item.badge}</Badge>}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content key={item.value} value={item.value} forceMount={keepMounted || undefined} className="cu-tabs__panel">
          {renderPanel ? renderPanel(item) : item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
