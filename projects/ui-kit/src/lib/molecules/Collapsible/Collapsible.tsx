import { ChevronDown } from 'lucide-react';
import { Collapsible as RadixCollapsible } from 'radix-ui';
import type { ReactElement, ReactNode } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { cx } from '../../internal/cx';

export interface CollapsibleProps {
  /** Optional. It opens from its trigger without it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text of the button. Pass `trigger` for your own button instead. */
  title?: ReactNode;
  /** Your own button, which then opens and closes the content. */
  trigger?: ReactElement;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Shows and hides a part of the page. */
export function Collapsible({ open, defaultOpen, onOpenChange, title, trigger, disabled, children, className }: CollapsibleProps) {
  return (
    <RadixCollapsible.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} disabled={disabled} className={cx('cu-collapsible', className)}>
      {trigger ? (
        <RadixCollapsible.Trigger asChild>{trigger}</RadixCollapsible.Trigger>
      ) : (
        <RadixCollapsible.Trigger className="cu-disclosure">
          {title}
          <Icon icon={ChevronDown} size="sm" className="cu-disclosure__icon" />
        </RadixCollapsible.Trigger>
      )}
      <RadixCollapsible.Content className="cu-collapsible__content">{children}</RadixCollapsible.Content>
    </RadixCollapsible.Root>
  );
}
