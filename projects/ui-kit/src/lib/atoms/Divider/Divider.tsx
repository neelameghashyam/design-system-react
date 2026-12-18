import { Separator } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

export interface DividerProps extends Omit<ComponentProps<'div'>, 'children'> {
  orientation?: 'horizontal' | 'vertical';
  /** Text in the middle of a horizontal divider, such as "or". */
  label?: string;
  /** Hides it from screen readers when it only separates visually. */
  decorative?: boolean;
}

/** A line between sections or items. */
export function Divider({ orientation = 'horizontal', label, decorative = false, className, ...props }: DividerProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div className={cx('cu-divider-labelled', className)} aria-hidden={decorative || undefined} {...props}>
        {label}
      </div>
    );
  }
  return (
    <Separator.Root
      orientation={orientation}
      decorative={decorative}
      className={cx('cu-divider', `cu-divider--${orientation}`, className)}
      {...props}
    />
  );
}
