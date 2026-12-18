import { DropdownMenu as RadixDropdownMenu } from 'radix-ui';
import type { ComponentProps, ReactElement } from 'react';
import { cx } from '../../internal/cx';
import type { MenuItems } from '../../internal/menu';
import { MenuList } from '../../internal/MenuList';
import type { Align, Side } from '../../internal/types';

export type { MenuGroup, MenuItem, MenuItems } from '../../internal/menu';

export interface DropdownMenuProps extends Omit<ComponentProps<'div'>, 'children'> {
  items: MenuItems;
  /** The button that opens the menu. */
  children: ReactElement;
  /** Optional. The menu opens from its trigger without it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: Side;
  align?: Align;
  disabled?: boolean;
}

/** A list of actions or links that opens from a button. */
export function DropdownMenu({ items, children, open, onOpenChange, side = 'bottom', align = 'start', disabled, className, ...props }: DropdownMenuProps) {
  return (
    <RadixDropdownMenu.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <RadixDropdownMenu.Trigger asChild disabled={disabled}>
        {children}
      </RadixDropdownMenu.Trigger>
      <RadixDropdownMenu.Portal>
        <RadixDropdownMenu.Content className={cx('cu-menu', className)} side={side} align={align} sideOffset={4} collisionPadding={8} {...props}>
          <MenuList items={items} parts={RadixDropdownMenu} />
        </RadixDropdownMenu.Content>
      </RadixDropdownMenu.Portal>
    </RadixDropdownMenu.Root>
  );
}
