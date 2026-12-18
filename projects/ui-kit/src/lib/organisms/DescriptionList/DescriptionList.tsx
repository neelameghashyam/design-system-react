import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export interface DescriptionItem {
  label: ReactNode;
  value?: ReactNode;
  key?: string;
}

export interface DescriptionListProps extends ComponentProps<'dl'> {
  items: DescriptionItem[];
  columns?: 1 | 2;
  /** Puts the value next to its label, or under it. */
  orientation?: 'horizontal' | 'vertical';
  /** Stands in for a missing value. */
  emptyText?: ReactNode;
}

const isEmpty = (value: unknown) => value === undefined || value === null || value === '';

/** Labelled values, such as the details of an order. */
export function DescriptionList({ items, columns = 1, orientation = 'horizontal', emptyText = '–', className, ...props }: DescriptionListProps) {
  return (
    <dl className={cx('cu-description-list', `cu-description-list--${orientation}`, `cu-description-list--columns-${columns}`, className)} {...props}>
      {items.map((item, index) => (
        <div key={item.key ?? index} className="cu-description-list__item">
          <dt>{item.label}</dt>
          <dd>{isEmpty(item.value) ? emptyText : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
