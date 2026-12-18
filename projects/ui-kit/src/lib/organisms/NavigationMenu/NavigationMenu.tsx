import { ChevronDown } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { Link } from '../../atoms/Link/Link';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { activeOf, toMenuItems, type NavigationItem } from '../../internal/navigation';
import { DropdownMenu } from '../../molecules/DropdownMenu/DropdownMenu';
import { NavList } from './NavList';

export type { Active, NavigationItem } from '../../internal/navigation';

export interface NavigationMenuProps extends ComponentProps<'nav'> {
  items: NavigationItem[];
  orientation?: 'horizontal' | 'vertical';
  /** Shows only icons, with the label in a tooltip. Only when vertical. */
  collapsed?: boolean;
  /** The path of the current page, such as `location.pathname`. Marks the link to it. */
  currentPath?: string;
  /** Tells this navigation apart from others on the page, for screen readers. */
  label?: string;
}

/** Links to the main parts of an app, in a row or a column. */
export function NavigationMenu({ items, orientation = 'horizontal', collapsed = false, currentPath, label, className, ...props }: NavigationMenuProps) {
  const text = useText({ label }, { label: 'mainNavigation' });
  return (
    <nav className={cx('cu-nav', collapsed && 'cu-nav--collapsed', className)} aria-label={text.label} {...props}>
      {orientation === 'vertical' ? (
        <NavList items={items} collapsed={collapsed} currentPath={currentPath} />
      ) : (
        <ul className="cu-nav__list cu-nav__list--horizontal">
          {items.map((item, index) => {
            const active = activeOf(item, currentPath);
            return (
              <li key={index}>
                {item.children ? (
                  <DropdownMenu items={toMenuItems(item.children)}>
                    <button type="button" className={cx('cu-nav__link', active && 'cu-nav__link--section')} disabled={item.disabled}>
                      {renderIcon(item.icon, 'sm')}
                      {item.label}
                      <Icon icon={ChevronDown} size="sm" className="cu-nav__chevron" />
                    </button>
                  </DropdownMenu>
                ) : (
                  <Link
                    className={cx('cu-nav__link', active === 'section' && 'cu-nav__link--section')}
                    unstyled
                    href={item.href}
                    external={item.external}
                    disabled={item.disabled}
                    aria-current={active === 'page' ? 'page' : undefined}
                  >
                    {renderIcon(item.icon, 'sm')}
                    {item.label}
                    {item.badge !== undefined && <Badge size="sm">{item.badge}</Badge>}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
