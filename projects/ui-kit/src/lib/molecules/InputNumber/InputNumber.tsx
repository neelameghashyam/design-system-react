import { Minus, Plus } from 'lucide-react';
import { useState, type ComponentProps, type KeyboardEvent } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useLocale, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { Size } from '../../internal/types';

export interface InputNumberProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'size' | 'min' | 'max' | 'step' | 'type' | 'onChange'> {
  /** `null` when empty. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: Size;
  error?: string;
  /** How the number is written, for example `{ style: 'currency', currency: 'EUR' }`. */
  format?: Intl.NumberFormatOptions;
  locale?: string;
  increaseLabel?: string;
  decreaseLabel?: string;
}

/** Reads a number written in the locale's way, such as "1.234,5" in German. */
export function parseNumber(text: string, locale: string): number | null {
  const parts = new Intl.NumberFormat(locale).formatToParts(-12345.6);
  const group = parts.find((part) => part.type === 'group')?.value ?? ',';
  const decimal = parts.find((part) => part.type === 'decimal')?.value ?? '.';
  const minus = parts.find((part) => part.type === 'minusSign')?.value ?? '-';
  const cleaned = text
    .split(group)
    .join('')
    .split(decimal)
    .join('.')
    .split(minus)
    .join('-')
    .replace(/[^\d.-]/g, '');
  if (!/\d/.test(cleaned)) return null;
  const number = Number(cleaned);
  return Number.isNaN(number) ? null : number;
}

/** A field for a number, with buttons and arrow keys to step it. */
export function InputNumber({
  value,
  defaultValue = null,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  size = 'md',
  error,
  format,
  locale,
  increaseLabel,
  decreaseLabel,
  disabled,
  placeholder,
  className,
  style,
  onBlur,
  onKeyDown,
  ...props
}: InputNumberProps) {
  const [current, setCurrent] = useControllableState<number | null>({ value, defaultValue, onChange: onValueChange });
  const lang = useLocale(locale);
  const text = useText({ increaseLabel, decreaseLabel }, { increaseLabel: 'increase', decreaseLabel: 'decrease' });
  const { control, errorId, invalid } = useField({ error, ...props });
  const formatter = new Intl.NumberFormat(lang, format);
  const shown = current === null ? '' : formatter.format(current);
  const [draft, setDraft] = useState<string | null>(null);

  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const commit = (n: number | null) => {
    setDraft(null);
    setCurrent(n === null ? null : clamp(n));
  };
  const stepBy = (direction: number) => {
    const base = draft === null ? current : parseNumber(draft, lang);
    commit(Number(((base ?? (Number.isFinite(min) ? min : 0) - direction * step) + direction * step).toFixed(10)));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    const keys: Record<string, () => void> = {
      ArrowUp: () => stepBy(1),
      ArrowDown: () => stepBy(-1),
      PageUp: () => stepBy(10),
      PageDown: () => stepBy(-10),
      Home: () => Number.isFinite(min) && commit(min),
      End: () => Number.isFinite(max) && commit(max),
      Enter: () => draft !== null && commit(parseNumber(draft, lang)),
    };
    const action = keys[event.key];
    if (action && !(event.key === 'Enter' && draft === null)) {
      if (event.key !== 'Enter') event.preventDefault();
      action();
    }
  };

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      <div className={cx('cu-control cu-input-number', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}>
        <button
          type="button"
          tabIndex={-1}
          className="cu-control__button"
          aria-label={text.decreaseLabel}
          disabled={disabled || (current !== null && current <= min)}
          onClick={() => stepBy(-1)}
        >
          <Icon icon={Minus} size="sm" />
        </button>
        <input
          type="text"
          inputMode="decimal"
          role="spinbutton"
          autoComplete="off"
          className="cu-control__native cu-input-number__input"
          aria-valuenow={current ?? undefined}
          aria-valuetext={shown || undefined}
          aria-valuemin={Number.isFinite(min) ? min : undefined}
          aria-valuemax={Number.isFinite(max) ? max : undefined}
          value={draft ?? shown}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={(event) => {
            onBlur?.(event);
            if (draft !== null) commit(parseNumber(draft, lang));
          }}
          onKeyDown={handleKeyDown}
          {...props}
          {...control}
        />
        <button
          type="button"
          tabIndex={-1}
          className="cu-control__button"
          aria-label={text.increaseLabel}
          disabled={disabled || (current !== null && current >= max)}
          onClick={() => stepBy(1)}
        >
          <Icon icon={Plus} size="sm" />
        </button>
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
