import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { Size } from '../../internal/types';

export interface PinInputProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the whole code once every box is filled. */
  onComplete?: (value: string) => void;
  length?: number;
  /** `number` accepts digits only and opens the number keyboard on phones. */
  type?: 'number' | 'text';
  /** Hides what was typed, like a password. */
  mask?: boolean;
  size?: Size;
  disabled?: boolean;
  /** Name for forms. */
  name?: string;
  error?: string;
  /** Names each box for screen readers. */
  boxLabel?: (position: number, length: number) => string;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

/** Boxes for a short code, such as a one-time password. Pasting fills them all. */
export function PinInput({
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  length = 6,
  type = 'number',
  mask = false,
  size = 'md',
  disabled,
  name,
  error,
  boxLabel,
  className,
  ...props
}: PinInputProps) {
  const [code, setCode] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const text = useText({ boxLabel }, { boxLabel: 'pinCharacter' });
  const { group, errorId, invalid, field } = useField({ error, name, 'aria-describedby': props['aria-describedby'] });
  const allowed = type === 'number' ? /\d/ : /\S/;
  const chars = Array.from({ length }, (_, index) => code[index] ?? '');

  const update = (next: string[], focus: number) => {
    const joined = next.join('').slice(0, length);
    setCode(joined);
    boxes.current[Math.min(focus, length - 1)]?.focus();
    if (joined.length === length && next.every(Boolean)) onComplete?.(joined);
  };

  const fill = (from: number, input: string) => {
    const typed = [...input].filter((char) => allowed.test(char));
    if (!typed.length) return;
    const next = [...chars];
    typed.forEach((char, offset) => {
      if (from + offset < length) next[from + offset] = char;
    });
    update(next, from + typed.length);
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const next = [...chars];
      if (next[index]) next[index] = '';
      else if (index > 0) next[index - 1] = '';
      update(next, next[index] === '' && !chars[index] ? index - 1 : index);
    } else if (event.key === 'ArrowLeft') boxes.current[index - 1]?.focus();
    else if (event.key === 'ArrowRight') boxes.current[index + 1]?.focus();
  };

  return (
    <div className={cx('cu-control-wrap', className)}>
      <div role="group" className="cu-pin-input" {...group} aria-label={props['aria-label']}>
        {chars.map((char, index) => (
          <input
            key={index}
            ref={(element) => {
              boxes.current[index] = element;
            }}
            className={cx('cu-control cu-pin-input__box', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
            type={mask ? 'password' : 'text'}
            inputMode={type === 'number' ? 'numeric' : 'text'}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={length}
            value={char}
            disabled={disabled}
            aria-label={text.boxLabel(index + 1, length)}
            aria-invalid={invalid || undefined}
            onChange={(event) => fill(index, event.target.value.replace(char, '') || event.target.value)}
            onKeyDown={(event) => onKeyDown(index, event)}
            onPaste={(event: ClipboardEvent<HTMLInputElement>) => {
              event.preventDefault();
              fill(0, event.clipboardData.getData('text'));
            }}
            onFocus={(event) => event.target.select()}
          />
        ))}
      </div>
      {(name ?? field?.name) && <input type="hidden" name={name ?? field?.name} value={code} />}
      <FieldError id={errorId} error={error} />
    </div>
  );
}
