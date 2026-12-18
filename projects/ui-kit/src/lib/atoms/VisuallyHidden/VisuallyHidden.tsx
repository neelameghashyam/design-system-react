import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

/** Text for screen readers only, such as a label for something only shown as an icon. */
export function VisuallyHidden({ className, ...props }: ComponentProps<'span'>) {
  return <span className={cx('cu-visually-hidden', className)} {...props} />;
}
