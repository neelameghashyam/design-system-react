import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { Badge } from '../../atoms/Badge/Badge';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { Link } from '../../atoms/Link/Link';
import { cx } from '../../internal/cx';
import { activeOf, toMenuItems, type NavigationItem } from '../../internal/navigation';
import { DropdownMenu } from '../../molecules/DropdownMenu/DropdownMenu';
import { Tooltip } from '../../molecules/Tooltip/Tooltip';

interface NavListProps {
  items: NavigationItem[];
  /** Shows only icons, with the label in a tooltip. */
  collapsed?: boolean | undefined;
  currentPath?: string | undefined;
  id?: string;
  nested?: boolean;
}

const initial = (label: string) => [...label][0];

/** A vertical list of links. Items with children open and close in place. */
export function NavList({ items, collapsed = false, currentPath, id, nested = false }: NavListProps) {
  const baseId = useId();
  // Opens the part of the list that has the current page.
  const [open, setOpen] = useState(() => new Set(items.filter((item) => item.children && activeOf(item, currentPath)).map((item) => item.label)));
  const toggle = (label: string) =>
    setOpen((previous) => {
      const next = new Set(previous);
      if (!next.delete(label)) next.add(label);
      return next;
    });

  return (
    <ul id={id} className={cx('cu-nav__list', nested && 'cu-nav__list--nested')}>
      {items.map((item, index) => {
        const active = activeOf(item, currentPath);
        if (item.children && !collapsed) {
          const isOpen = open.has(item.label);
          return (
            <li key={index}>
              <button
                type="button"
                className={cx('cu-nav__link', active && 'cu-nav__link--section')}
                disabled={item.disabled}
                aria-expanded={isOpen}
                aria-controls={isOpen ? `${baseId}-${index}` : undefined}
                onClick={() => toggle(item.label)}
              >
                {renderIcon(item.icon, 'sm')}
                <span className="cu-nav__label">{item.label}</span>
                {item.badge !== undefined && <Badge size="sm">{item.badge}</Badge>}
                <Icon icon={ChevronDown} size="sm" className="cu-nav__chevron" />
              </button>
              {isOpen && <NavList id={`${baseId}-${index}`} nested items={item.children} currentPath={currentPath} />}
            </li>
          );
        }
        if (item.children) {
          return (
            <li key={index}>
              <DropdownMenu items={toMenuItems(item.children)} side="right">
                <button type="button" className={cx('cu-nav__link', active && 'cu-nav__link--section')} disabled={item.disabled} aria-label={item.label} title={item.label}>
                  {item.icon ? renderIcon(item.icon, 'sm') : <span aria-hidden="true">{initial(item.label)}</span>}
                </button>
              </DropdownMenu>
            </li>
          );
        }
        return (
          <li key={index}>
            <Tooltip content={item.label} side="right" delay={0} disabled={!collapsed}>
              <Link
                className={cx('cu-nav__link', active === 'section' && 'cu-nav__link--section')}
                unstyled
                href={item.href}
                external={item.external}
                disabled={item.disabled}
                aria-current={active === 'page' ? 'page' : undefined}
                aria-label={collapsed ? item.label : undefined}
              >
                {item.icon ? renderIcon(item.icon, 'sm') : collapsed && <span aria-hidden="true">{initial(item.label)}</span>}
                {!collapsed && (
                  <>
                    <span className="cu-nav__label">{item.label}</span>
                    {item.badge !== undefined && <Badge size="sm">{item.badge}</Badge>}
                  </>
                )}
              </Link>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
