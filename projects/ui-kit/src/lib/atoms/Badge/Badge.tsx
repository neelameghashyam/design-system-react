import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';
import { renderIcon } from '../Icon/Icon';

const badge = cva('cu-badge', {
  variants: {
    variant: {
      neutral: 'cu-badge--neutral',
      primary: 'cu-badge--primary',
      success: 'cu-badge--success',
      warning: 'cu-badge--warning',
      danger: 'cu-badge--danger',
      info: 'cu-badge--info',
    },
    size: { sm: 'cu-badge--sm', md: 'cu-badge--md', lg: 'cu-badge--lg' },
  },
  defaultVariants: { variant: 'neutral', size: 'md' },
});

export interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badge> {
  icon?: IconSource;
}

/** A short status or category, such as "Active" or "Beta". */
export function Badge({ variant, size, icon, className, children, ...props }: BadgeProps) {
  return (
    <span className={cx(badge({ variant, size }), className)} {...props}>
      {renderIcon(icon)}
      {children}
    </span>
  );
}
