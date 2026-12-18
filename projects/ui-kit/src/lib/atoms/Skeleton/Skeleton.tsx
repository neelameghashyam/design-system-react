import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

export interface SkeletonProps extends ComponentProps<'span'> {
  /** Any CSS width. */
  width?: string;
  /** Any CSS height. */
  height?: string;
  shape?: 'text' | 'rect' | 'circle';
}

/**
 * A grey shape where content is loading. Hidden from screen readers: put `aria-busy` on the
 * region that is loading.
 */
export function Skeleton({ width, height, shape = 'text', className, style, ...props }: SkeletonProps) {
  return <span aria-hidden="true" className={cx('cu-skeleton', `cu-skeleton--${shape}`, className)} style={{ width, height, ...style }} {...props} />;
}
