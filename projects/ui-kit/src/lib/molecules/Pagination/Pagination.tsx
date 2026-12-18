import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { pageList } from '../../internal/pages';
import type { Size } from '../../internal/types';

export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'onChange'> {
  /** Starts at 1. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** How many items there are in total, not pages. */
  total: number;
  pageSize?: number;
  /** How many pages to show on each side of the current one. */
  siblings?: number;
  /** Makes links of the buttons: gets a page, returns its address. */
  getHref?: (page: number) => string;
  size?: Size;
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  pageLabel?: (page: number) => string;
}

/** Moves between the pages of a long list. */
export function Pagination({
  page,
  defaultPage = 1,
  onPageChange,
  total,
  pageSize = 10,
  siblings = 1,
  getHref,
  size = 'sm',
  label,
  previousLabel,
  nextLabel,
  pageLabel,
  ...props
}: PaginationProps) {
  const [current, setCurrent] = useControllableState({ value: page, defaultValue: defaultPage, onChange: onPageChange });
  const text = useText({ label, previousLabel, nextLabel, pageLabel }, { label: 'pages', previousLabel: 'previousPage', nextLabel: 'nextPage', pageLabel: 'page' });
  const count = Math.max(1, Math.ceil(total / pageSize));

  const target = (to: number) => {
    const enabled = to >= 1 && to <= count;
    return {
      size,
      disabled: !enabled,
      ...(getHref && enabled ? { href: getHref(to), onClick: () => setCurrent(to) } : { onClick: () => enabled && setCurrent(to) }),
    };
  };

  return (
    <nav aria-label={text.label} {...props}>
      <ul className="cu-pagination">
        <li>
          <Button variant="ghost" square aria-label={text.previousLabel} {...target(current - 1)}>
            <Icon icon={ChevronLeft} size="sm" flip />
          </Button>
        </li>
        {pageList(current, count, siblings).map((item, index) => (
          <li key={index}>
            {item ? (
              <Button
                className="cu-pagination__page"
                variant={item === current ? 'primary' : 'ghost'}
                square
                aria-label={text.pageLabel(item)}
                aria-current={item === current ? 'page' : undefined}
                {...target(item)}
              >
                {item}
              </Button>
            ) : (
              <span className="cu-pagination__gap" aria-hidden="true">
                …
              </span>
            )}
          </li>
        ))}
        <li>
          <Button variant="ghost" square aria-label={text.nextLabel} {...target(current + 1)}>
            <Icon icon={ChevronRight} size="sm" flip />
          </Button>
        </li>
      </ul>
    </nav>
  );
}
