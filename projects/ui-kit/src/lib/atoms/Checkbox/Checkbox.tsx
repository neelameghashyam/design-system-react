import { useEffect, useRef, type ChangeEvent, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { FieldError } from '../../internal/FieldError';
import { useField } from '../../internal/field';
import { mergeRefs } from '../../internal/refs';
import type { Size } from '../../internal/types';

export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'size' | 'type'> {
  /** Text next to the box. `children` works too, for richer content. */
  label?: ReactNode;
  description?: ReactNode;
  error?: string;
  size?: Size;
  /** Shows a dash, for "some of these are checked". The next click checks it. */
  indeterminate?: boolean;
  /** Called with the new state. `onChange` works too. */
  onCheckedChange?: (checked: boolean) => void;
}

/** A box to tick. `className` and `style` go on the outer element, the rest on the native input. */
export function Checkbox({
  label,
  description,
  error,
  size = 'md',
  indeterminate = false,
  onCheckedChange,
  onChange,
  disabled,
  className,
  style,
  children,
  ref,
  ...props
}: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null);
  const { control, errorId, invalid } = useField({ error, ...props });

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onCheckedChange?.(event.target.checked);
  };

  const text = children ?? label;

  return (
    <div className={cx('cu-checkbox-wrap', className)} style={style}>
      <label className={cx('cu-checkbox', `cu-checkbox--${size}`, disabled && 'cu-checkbox--disabled')}>
        <input ref={mergeRefs(ref, input)} type="checkbox" disabled={disabled} onChange={handleChange} {...props} {...control} />
        <span className={cx('cu-checkbox__box', invalid && 'cu-checkbox__box--error')} />
        {(text || description) && (
          <span className="cu-checkbox__text">
            <span className="cu-checkbox__label">{text}</span>
            {description && <span className="cu-checkbox__description">{description}</span>}
          </span>
        )}
      </label>
      <FieldError id={errorId} error={error} className="cu-checkbox__error" />
    </div>
  );
}
