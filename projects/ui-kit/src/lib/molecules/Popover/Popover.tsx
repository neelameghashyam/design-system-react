import { Popover as RadixPopover } from 'radix-ui';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import type { Align, Side } from '../../internal/types';

export interface PopoverProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The element that opens the panel, such as a Button. */
  trigger: ReactElement;
  /** Optional. The panel opens from its trigger without it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: Side;
  align?: Align;
  /** The content. A function gets `close`. */
  children?: ReactNode | ((close: () => void) => ReactNode);
}

/** A panel that opens next to its trigger, for content that needs more room than a tooltip. */
export function Popover({ trigger, open, defaultOpen = false, onOpenChange, side = 'bottom', align = 'center', className, children, ...props }: PopoverProps) {
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  return (
    <RadixPopover.Root open={isOpen} onOpenChange={setOpen}>
      <RadixPopover.Trigger asChild>{trigger}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content className={cx('cu-popover', className)} side={side} align={align} sideOffset={4} collisionPadding={8} {...props}>
          {typeof children === 'function' ? children(() => setOpen(false)) : children}
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
