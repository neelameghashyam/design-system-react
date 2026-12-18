import type { ChangeEvent, ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import type { Size } from '../../internal/types';
import { Spinner } from '../Spinner/Spinner';

export interface SwitchProps extends Omit<ComponentProps<'input'>, 'size' | 'type'> {
  label?: ReactNode;
  description?: ReactNode;
  size?: Size;
  /** Shows a spinner and blocks changes, for a setting that is being saved. */
  loading?: boolean;
  /** Called with the new state. `onChange` works too. */
  onCheckedChange?: (checked: boolean) => void;
}

/** Turns a setting on or off, taking effect right away. */
export function Switch({
  label,
  description,
  size = 'md',
  loading = false,
  onCheckedChange,
  onChange,
  disabled,
  className,
  style,
  ...props
}: SwitchProps) {
  const { control } = useField(props);
  const inactive = disabled || loading;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onCheckedChange?.(event.target.checked);
  };

  return (
    <label className={cx('cu-switch', `cu-switch--${size}`, inactive && 'cu-switch--disabled', className)} style={style}>
      <input type="checkbox" role="switch" disabled={inactive} aria-busy={loading || undefined} onChange={handleChange} {...props} {...control} />
      <span className="cu-switch__track">
        <span className="cu-switch__thumb">{loading && <Spinner className="cu-switch__spinner" size="sm" aria-hidden />}</span>
      </span>
      {(label || description) && (
        <span className="cu-switch__text">
          <span className="cu-switch__label">{label}</span>
          {description && <span className="cu-switch__description">{description}</span>}
        </span>
      )}
    </label>
  );
}
