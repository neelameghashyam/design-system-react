import { useLayoutEffect, useRef, type ChangeEvent, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import { FieldError } from '../../internal/FieldError';
import { useField } from '../../internal/field';
import { mergeRefs } from '../../internal/refs';
import type { Size } from '../../internal/types';

export interface TextareaProps extends ComponentProps<'textarea'> {
  size?: Size;
  error?: string;
  /** Grows with its content, up to `maxRows`. */
  autoresize?: boolean;
  maxRows?: number;
  /** Called with the new text. `onChange` works too. */
  onValueChange?: (value: string) => void;
}

/** A text field for several lines. `className` and `style` go on the outer box. */
export function Textarea({
  size = 'md',
  error,
  autoresize = false,
  maxRows,
  rows = 3,
  onValueChange,
  onChange,
  disabled,
  className,
  style,
  ref,
  value,
  ...props
}: TextareaProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { control, errorId, invalid } = useField({ error, ...props });

  const resize = () => {
    const element = textarea.current;
    if (!autoresize || !element) return;
    element.style.height = 'auto';
    const { lineHeight, paddingTop, paddingBottom, borderTopWidth, borderBottomWidth } = getComputedStyle(element);
    const frame = parseFloat(paddingTop) + parseFloat(paddingBottom) + parseFloat(borderTopWidth) + parseFloat(borderBottomWidth);
    const limit = maxRows ? parseFloat(lineHeight) * maxRows + frame : Infinity;
    element.style.height = `${Math.min(element.scrollHeight + parseFloat(borderTopWidth) + parseFloat(borderBottomWidth), limit)}px`;
    element.style.overflowY = element.scrollHeight + frame > limit ? 'auto' : 'hidden';
  };

  useLayoutEffect(resize, [value, autoresize, maxRows]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
    onValueChange?.(event.target.value);
    resize();
  };

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      <textarea
        ref={mergeRefs(ref, textarea)}
        rows={rows}
        value={value}
        disabled={disabled}
        className={cx(
          'cu-control cu-textarea',
          `cu-control--${size}`,
          invalid && 'cu-control--error',
          disabled && 'cu-control--disabled',
          autoresize && 'cu-textarea--autoresize'
        )}
        onChange={handleChange}
        {...props}
        {...control}
      />
      <FieldError id={errorId} error={error} />
    </div>
  );
}
