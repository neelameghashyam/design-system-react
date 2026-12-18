import { Menu } from 'lucide-react';
import { useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { Icon } from '../../atoms/Icon/Icon';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { NavigationItem } from '../../internal/navigation';
import { Drawer } from '../../molecules/Drawer/Drawer';
import { NavigationMenu } from '../NavigationMenu/NavigationMenu';

export interface HeaderProps extends ComponentProps<'header'> {
  productName?: string;
  /** Replaces the product name, such as a logo that links home. */
  brand?: ReactNode;
  /** Links, which move into a menu on small screens. */
  items?: NavigationItem[];
  /** Your own navigation, instead of `items`. Also moves into the menu. */
  nav?: ReactNode;
  /** At the end, such as a user menu. Replaces the avatar of `userName`. */
  actions?: ReactNode;
  userName?: string;
  /** The path of the current page, to mark its link. */
  currentPath?: string;
  /** Stays at the top while the page scrolls. */
  sticky?: boolean;
  menuLabel?: string;
}

/** The bar at the top of an app: product, navigation and actions. */
export function Header({ productName = 'Core UI', brand, items, nav, actions, userName, currentPath, sticky = false, menuLabel, className, ...props }: HeaderProps) {
  const text = useText({ menuLabel }, { menuLabel: 'menu' });
  const [open, setOpen] = useState(false);
  const hasNav = !!items || nav != null;

  /** The menu has done its work once a link is followed. */
  const closeOnLink = (event: MouseEvent) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  };

  return (
    <header className={cx('cu-header', sticky && 'cu-header--sticky', className)} {...props}>
      {hasNav && (
        <button type="button" className="cu-control__button cu-header__menu" aria-label={text.menuLabel} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <Icon icon={Menu} />
        </button>
      )}
      <div className="cu-header__brand">{brand ?? <strong>{productName}</strong>}</div>
      {items ? <NavigationMenu className="cu-header__nav" items={items} currentPath={currentPath} /> : nav != null && <nav className="cu-header__nav">{nav}</nav>}
      <div className="cu-header__actions">{actions ?? (userName && <Avatar name={userName} size="sm" />)}</div>
      {hasNav && (
        <Drawer open={open} onOpenChange={setOpen} side="start" size="sm" title={productName} onClick={closeOnLink}>
          {items ? <NavigationMenu items={items} orientation="vertical" currentPath={currentPath} /> : <nav className="cu-header__drawer-nav">{nav}</nav>}
        </Drawer>
      )}
    </header>
  );
}
