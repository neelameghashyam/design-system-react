import { Tooltip as RadixTooltip } from 'radix-ui';
import type { ReactElement, ReactNode } from 'react';
import type { Align, Side } from '../../internal/types';

export interface TooltipProps {
  /** Read after the name of the trigger. An icon button still needs an `aria-label`. */
  content?: ReactNode;
  /** The element the tooltip describes. It must be able to take focus. */
  children: ReactElement;
  side?: Side;
  align?: Align;
  /** Milliseconds before it opens on hover. Focus opens it right away. */
  delay?: number;
  disabled?: boolean;
}

/** A short hint that appears on hover and focus. */
export function Tooltip({ content, children, side = 'top', align = 'center', delay = 500, disabled = false }: TooltipProps) {
  if (disabled || content == null || content === '') return children;
  return (
    <RadixTooltip.Provider delayDuration={delay}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content className="cu-tooltip" side={side} align={align} sideOffset={6} collisionPadding={8}>
            {content}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
