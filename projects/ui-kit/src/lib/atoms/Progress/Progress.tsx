import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { Size } from '../../internal/types';

export interface ProgressProps extends ComponentProps<'div'> {
  /** Leave out when the remaining time is unknown. */
  value?: number;
  max?: number;
  /** What is in progress, for screen readers. */
  label: string;
  showValue?: boolean;
  size?: Size;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
}

/** How far a task has got. */
export function Progress({ value, max = 100, label, showValue = false, size = 'md', variant = 'primary', className, ...props }: ProgressProps) {
  const percent = value === undefined ? undefined : Math.round((Math.min(Math.max(value, 0), max) / max) * 100);
  return (
    <div className={cx('cu-progress', className)} {...props}>
      <div
        className={cx('cu-progress__track', `cu-progress__track--${size}`)}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className={cx('cu-progress__bar', `cu-progress__bar--${variant}`, percent === undefined && 'cu-progress__bar--indeterminate')}
          style={percent === undefined ? undefined : { width: `${percent}%` }}
        />
      </div>
      {showValue && percent !== undefined && (
        <span className="cu-progress__value" aria-hidden="true">
          {percent}%
        </span>
      )}
    </div>
  );
}
