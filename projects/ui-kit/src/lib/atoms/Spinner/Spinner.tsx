import type { ComponentProps } from 'react';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { Size } from '../../internal/types';

export interface SpinnerProps extends Omit<ComponentProps<'span'>, 'color'> {
  size?: Size;
  /** Any CSS colour for the arc. Defaults to the primary colour. */
  color?: string;
  /** Read out by screen readers. Default: the "loading" message. */
  label?: string;
}

/** Shows that something is loading. */
export function Spinner({ size = 'md', color, label, className, style, ...props }: SpinnerProps) {
  const text = useText({ label }, { label: 'loading' });
  return (
    <span
      role="status"
      aria-label={text.label}
      className={cx('cu-spinner', `cu-spinner--${size}`, className)}
      style={color ? { borderTopColor: color, borderRightColor: color, ...style } : style}
      {...props}
    />
  );
}
