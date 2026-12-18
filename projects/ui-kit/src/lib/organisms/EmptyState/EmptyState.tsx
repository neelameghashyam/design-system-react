import { Inbox } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { renderIcon } from '../../atoms/Icon/Icon';
import { cx } from '../../internal/cx';
import type { IconSource, Size } from '../../internal/types';

export interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  icon?: IconSource;
  size?: Size;
  /** A button or link to get started. */
  action?: ReactNode;
  /** The title's heading level, to fit the page's outline. */
  headingLevel?: 2 | 3 | 4;
}

/** Shown where content would be, such as an empty list or no search results. */
export function EmptyState({ title, description, icon = Inbox, size = 'md', action, headingLevel = 3, className, ...props }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className={cx('cu-empty-state', `cu-empty-state--${size}`, className)} {...props}>
      <div className="cu-empty-state__icon">{renderIcon(icon, 'lg')}</div>
      <Heading className="cu-empty-state__title">{title}</Heading>
      {description && <p className="cu-empty-state__description">{description}</p>}
      {action && <div className="cu-empty-state__action">{action}</div>}
    </div>
  );
}
