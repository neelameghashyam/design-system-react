import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

export interface FieldGroupProps extends ComponentProps<'div'> {
  orientation?: 'horizontal' | 'vertical';
}

/** Joins controls and buttons into one shape, such as a field with a button. */
export function FieldGroup({ orientation = 'horizontal', className, ...props }: FieldGroupProps) {
  return <div role="group" className={cx('cu-field-group', `cu-field-group--${orientation}`, className)} {...props} />;
}
