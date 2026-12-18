import type { ComponentProps, ElementType } from 'react';
import { cx } from '../../internal/cx';

export interface ContainerProps extends ComponentProps<'div'> {
  /** Largest width: sm 40rem, md 60rem, lg 80rem, or full. */
  size?: 'sm' | 'md' | 'lg' | 'full';
  /** The element to render, such as `main` or `section`. */
  as?: ElementType;
}

/** Centres content and keeps it to a readable width, with room at the sides. */
export function Container({ size = 'lg', as: Element = 'div', className, ...props }: ContainerProps) {
  return <Element className={cx('cu-container', `cu-container--${size}`, className)} {...props} />;
}
