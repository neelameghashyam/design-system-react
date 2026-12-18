import type { CSSProperties, ComponentProps } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import { FieldError } from '../../internal/FieldError';
import { useField } from '../../internal/field';

export interface SliderProps extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Shows the value next to the slider. */
  showValue?: boolean;
  /** How the value is shown and read out, for example `(v) => v + ' km'`. */
  format?: (value: number) => string;
  error?: string;
}

/** Picks a number from a range by dragging. A native range input, styled. */
export function Slider({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = false,
  format = String,
  error,
  onChange,
  className,
  style,
  ...props
}: SliderProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue: defaultValue ?? min, onChange: onValueChange });
  const { control, errorId } = useField({ error, ...props });
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      <div className="cu-slider">
        <input
          type="range"
          className="cu-slider__input"
          min={min}
          max={max}
          step={step}
          value={current}
          aria-valuetext={format(current)}
          style={{ '--fill': `${percent}%` } as CSSProperties}
          onChange={(event) => {
            onChange?.(event);
            setCurrent(Number(event.target.value));
          }}
          {...props}
          {...control}
        />
        {showValue && (
          <output className="cu-slider__value" aria-hidden="true">
            {format(current)}
          </output>
        )}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
