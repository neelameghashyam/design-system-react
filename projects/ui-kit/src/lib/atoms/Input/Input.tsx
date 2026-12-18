import { useRef, type ChangeEvent, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { FieldError } from '../../internal/FieldError';
import { useField } from '../../internal/field';
import { mergeRefs } from '../../internal/refs';
import type { IconSource, Size } from '../../internal/types';
import { renderIcon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';

export interface InputProps extends Omit<ComponentProps<'input'>, 'size' | 'prefix'> {
  size?: Size;
  /** Shows the message under the field and marks the field invalid. */
  error?: string;
  icon?: IconSource;
  trailingIcon?: IconSource;
  /** Shows a spinner at the end, such as while a search runs. */
  loading?: boolean;
  /** Content before the text, inside the box, such as a currency sign. */
  prefix?: ReactNode;
  /** Content after the text, inside the box, such as a unit or a button. */
  suffix?: ReactNode;
  /** Called with the new text. `onChange` works too. */
  onValueChange?: (value: string) => void;
}

/**
 * A one-line text field. `className` and `style` go on the outer box; every other prop goes
 * on the native `<input>`.
 */
export function Input({
  size = 'md',
  error,
  icon,
  trailingIcon,
  loading = false,
  prefix,
  suffix,
  onValueChange,
  onChange,
  disabled,
  type = 'text',
  className,
  style,
  ref,
  ...props
}: InputProps) {
  const input = useRef<HTMLInputElement>(null);
  const { control, errorId, invalid } = useField({ error, ...props });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      {/* Clicking the padding or an icon focuses the input, like the native control. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div
        className={cx('cu-control', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as Element).closest('.cu-input__icon')) input.current?.focus();
        }}
      >
        {prefix}
        {renderIcon(icon, 'md', 'cu-input__icon')}
        <input
          ref={mergeRefs(ref, input)}
          type={type}
          className="cu-control__native cu-input"
          disabled={disabled}
          onChange={handleChange}
          {...props}
          {...control}
        />
        {loading ? <Spinner size="sm" /> : renderIcon(trailingIcon, 'md', 'cu-input__icon')}
        {suffix}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
