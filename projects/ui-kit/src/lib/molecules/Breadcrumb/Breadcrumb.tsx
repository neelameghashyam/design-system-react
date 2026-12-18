import { ChevronRight, Ellipsis } from 'lucide-react';
import { Fragment, type ComponentProps } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { Link } from '../../atoms/Link/Link';
import { useText } from '../../provider/context';
import type { IconSource } from '../../internal/types';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: IconSource;
}

export interface BreadcrumbProps extends ComponentProps<'nav'> {
  /** From the top of the site down. The last one is the current page. */
  items: BreadcrumbItem[];
  /** How many to show. The ones after the first collapse into a menu. */
  max?: number;
  label?: string;
  moreLabel?: string;
}

/** Where the current page sits in the site, with links to the pages above it. */
export function Breadcrumb({ items, max = Infinity, label, moreLabel, className, ...props }: BreadcrumbProps) {
  const text = useText({ label, moreLabel }, { label: 'breadcrumb', moreLabel: 'showHiddenPages' });
  const extra = items.length - Math.max(max, 2);
  const hidden = extra > 0 ? items.slice(1, extra + 1) : [];
  const shown = items.filter((item) => !hidden.includes(item));
  const separator = <Icon icon={ChevronRight} size="sm" flip className="cu-breadcrumb__separator" />;

  return (
    <nav aria-label={text.label} className={className} {...props}>
      <ol className="cu-breadcrumb">
        {shown.map((item, index) => (
          <Fragment key={index}>
            <li className="cu-breadcrumb__item">
              {index > 0 && separator}
              {renderIcon(item.icon, 'sm')}
              {index === shown.length - 1 ? (
                <span className="cu-breadcrumb__current" aria-current="page">
                  {item.label}
                </span>
              ) : item.href !== undefined ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                item.label
              )}
            </li>
            {index === 0 && hidden.length > 0 && (
              <li className="cu-breadcrumb__item">
                {separator}
                <DropdownMenu items={hidden.map((page) => ({ label: page.label, href: page.href, icon: page.icon }))}>
                  <button type="button" className="cu-control__button" aria-label={text.moreLabel}>
                    <Icon icon={Ellipsis} size="sm" />
                  </button>
                </DropdownMenu>
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

