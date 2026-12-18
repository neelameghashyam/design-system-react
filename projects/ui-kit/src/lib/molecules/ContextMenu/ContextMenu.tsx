import { ContextMenu as RadixContextMenu } from 'radix-ui';
import type { ReactElement } from 'react';
import { cx } from '../../internal/cx';
import type { MenuItems } from '../../internal/menu';
import { MenuList, type MenuParts } from '../../internal/MenuList';

export interface ContextMenuProps {
  items: MenuItems;
  /** The area that opens the menu on right-click or long press. */
  children: ReactElement;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/** A menu that opens where people right-click, or long-press on touch screens. */
export function ContextMenu({ items, children, onOpenChange, disabled, className }: ContextMenuProps) {
  return (
    <RadixContextMenu.Root onOpenChange={onOpenChange} modal={false}>
      <RadixContextMenu.Trigger asChild disabled={disabled}>
        {children}
      </RadixContextMenu.Trigger>
      <RadixContextMenu.Portal>
        <RadixContextMenu.Content className={cx('cu-menu', className)} collisionPadding={8}>
          <MenuList items={items} parts={RadixContextMenu as unknown as MenuParts} />
        </RadixContextMenu.Content>
      </RadixContextMenu.Portal>
    </RadixContextMenu.Root>
  );
}
