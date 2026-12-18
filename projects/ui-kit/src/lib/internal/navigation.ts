import type { MenuItem } from './menu';
import type { IconSource } from './types';

export interface NavigationItem {
  label: string;
  icon?: IconSource;
  href?: string;
  external?: boolean;
  /** A short text after the label, such as a count. */
  badge?: string | number;
  disabled?: boolean;
  /** Marks the current page. Found from `currentPath` and `href` when left out. */
  active?: boolean;
  children?: NavigationItem[];
}

/** `page` for the current page, `section` when the current page is somewhere below it. */
export type Active = 'page' | 'section' | undefined;

export function activeOf(item: NavigationItem, currentPath: string | undefined): Active {
  if (item.active) return 'page';
  if (item.active === undefined && currentPath !== undefined && item.href !== undefined && !item.external) {
    const path = item.href.split(/[?#]/)[0]!;
    if (currentPath === path) return 'page';
    if (path !== '/' && currentPath.startsWith(`${path}/`)) return 'section';
  }
  return item.children?.some((child) => activeOf(child, currentPath)) ? 'section' : undefined;
}

export function toMenuItems(items: NavigationItem[]): MenuItem[] {
  return items.map(({ label, icon, href, external, disabled, children }) => ({
    label,
    ...(icon && { icon }),
    ...(href !== undefined && { href }),
    ...(external !== undefined && { external }),
    ...(disabled !== undefined && { disabled }),
    ...(children && { children: toMenuItems(children) }),
  }));
}
