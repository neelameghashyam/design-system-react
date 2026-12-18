import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { renderIcon } from '../../atoms/Icon/Icon';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { cx } from '../../internal/cx';
import type { IconSource, Status } from '../../internal/types';

const ICONS: Record<Status, IconSource | undefined> = { neutral: undefined, info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

export interface TimelineItem {
  title: ReactNode;
  description?: ReactNode;
  /** Shown as it is, such as "2 hours ago". */
  time?: string;
  /** The same moment for machines, such as `2026-03-12T09:30`. */
  dateTime?: string;
  icon?: IconSource;
  status?: Status;
  /** Says what the colour means, for people who can't see it. */
  statusLabel?: string;
}

export interface TimelineProps extends ComponentProps<'ol'> {
  /** In the order to show them. */
  items: TimelineItem[];
}

/** Events in order, such as the history of an order. */
export function Timeline({ items, className, ...props }: TimelineProps) {
  return (
    <ol className={cx('cu-timeline', className)} {...props}>
      {items.map((item, index) => (
        <li key={index} className="cu-timeline__item">
          <span className={cx('cu-timeline__marker', `cu-timeline__marker--${item.status ?? 'neutral'}`)}>
            {renderIcon(item.icon ?? ICONS[item.status ?? 'neutral'], 'sm')}
          </span>
          <div className="cu-timeline__content">
            <p className="cu-timeline__title">
              {item.title}
              {item.statusLabel && <VisuallyHidden> ({item.statusLabel})</VisuallyHidden>}
            </p>
            {item.time && (
              <time className="cu-timeline__time" dateTime={item.dateTime}>
                {item.time}
              </time>
            )}
            {item.description && <div className="cu-timeline__description">{item.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
