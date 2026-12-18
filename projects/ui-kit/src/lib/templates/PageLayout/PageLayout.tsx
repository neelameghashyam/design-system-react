import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { Breadcrumb, type BreadcrumbItem } from '../../molecules/Breadcrumb/Breadcrumb';

export interface PageLayoutProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The main heading of the page. */
  title?: ReactNode;
  description?: ReactNode;
  /** Pages above this one, or your own breadcrumb. */
  breadcrumb?: BreadcrumbItem[] | ReactNode;
  /** Buttons for the whole page. */
  actions?: ReactNode;
  /** Keeps lines of text short enough to read. */
  narrow?: boolean;
}

/** The inside of one page: where you are, what it's called and what you can do. */
export function PageLayout({ title, description, breadcrumb, actions, narrow = false, className, children, ...props }: PageLayoutProps) {
  return (
    <div className={cx('cu-page', narrow && 'cu-page--narrow', className)} {...props}>
      <div className="cu-page__header">
        {Array.isArray(breadcrumb) ? <Breadcrumb items={breadcrumb as BreadcrumbItem[]} /> : breadcrumb}
        <div className="cu-page__heading">
          <div>
            {title && <h1 className="cu-page__title">{title}</h1>}
            {description && <p className="cu-page__description">{description}</p>}
          </div>
          {actions && <div className="cu-page__actions">{actions}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}
