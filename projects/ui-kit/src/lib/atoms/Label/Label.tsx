import { Label as RadixLabel } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';

export interface LabelProps extends ComponentProps<'label'> {
  /** Shows a star. Screen readers hear "required" from the control itself. */
  required?: boolean;
}

/** Names a form control. Point `htmlFor` at the control's id, or wrap the control. */
export function Label({ required = false, className, children, ...props }: LabelProps) {
  return (
    <RadixLabel.Root className={cx('cu-label', className)} {...props}>
      {children}
      {required && (
        <span className="cu-label__required" aria-hidden="true">
          {' *'}
        </span>
      )}
    </RadixLabel.Root>
  );
}
