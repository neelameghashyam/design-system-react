import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

export interface ChipProps extends ComponentProps<'span'> {
  /** A count or short text. Without it, the chip is a dot. */
  text?: string | number;
  /** Numbers above this show as "99+". */
  max?: number;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
  position?: 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start';
  show?: boolean;
  /** What the chip means to a screen reader, such as "3 unread messages". */
  label?: string;
}

/** A dot or count on the corner of something, such as unread messages on a bell. */
export function Chip({ text, max = 99, color = 'danger', position = 'top-end', show = true, label, className, children, ...props }: ChipProps) {
  const content = typeof text === 'number' && text > max ? `${max}+` : text;
  return (
    <span className={cx('cu-chip', className)} {...props}>
      {children}
      {show && (
        <>
          <span
            className={cx('cu-chip__mark', `cu-chip__mark--${color}`, `cu-chip__mark--${position}`, content === undefined && 'cu-chip__mark--dot')}
            aria-hidden={label ? true : undefined}
          >
            {content}
          </span>
          {label && <VisuallyHidden>{label}</VisuallyHidden>}
        </>
      )}
    </span>
  );
}
