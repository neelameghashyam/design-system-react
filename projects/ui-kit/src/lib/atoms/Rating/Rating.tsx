import { Star } from 'lucide-react';
import { useId, type CSSProperties, type ComponentProps } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useMessages } from '../../provider/context';
import { cx } from '../../internal/cx';
import { FieldError } from '../../internal/FieldError';
import { useField } from '../../internal/field';
import type { Size } from '../../internal/types';
import { Icon } from '../Icon/Icon';

export interface RatingProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** The number of stars chosen, from 1. 0 means none yet. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** How many stars there are. */
  max?: number;
  /** Only shows the rating, which can then have a fraction, such as 3.5. */
  readOnly?: boolean;
  disabled?: boolean;
  size?: Size;
  /** Names the stars for screen readers, unless a FormField or `aria-label` does. */
  label?: string;
  /** Name of the radio inputs, for forms. */
  name?: string;
  error?: string;
}

/** Stars to give or show a rating. */
export function Rating({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  disabled = false,
  size = 'md',
  label,
  name,
  error,
  className,
  ...props
}: RatingProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const messages = useMessages();
  const { group, errorId, field } = useField({ error, name, 'aria-describedby': props['aria-describedby'] });
  const groupName = useId();
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  if (readOnly) {
    const fill = (star: number) => Math.round(Math.min(Math.max(current - star + 1, 0), 1) * 100);
    return (
      <span role="img" aria-label={messages.rated(current, max)} className={cx('cu-rating', 'cu-rating--readonly', `cu-rating--${size}`, className)} {...props}>
        {stars.map((star) => (
          <span key={star} className="cu-rating__star">
            <Icon icon={Star} size={size} className="cu-rating__icon" />
            {fill(star) > 0 && (
              <Icon
                icon={<Star style={{ '--fill': `${100 - fill(star)}%` } as CSSProperties} />}
                size={size}
                className="cu-rating__icon cu-rating__icon--on cu-rating__fill"
              />
            )}
          </span>
        ))}
      </span>
    );
  }

  return (
    <div className="cu-control-wrap">
      <div
        role="radiogroup"
        className={cx('cu-rating', `cu-rating--${size}`, disabled && 'cu-rating--disabled', className)}
        aria-disabled={disabled || undefined}
        {...group}
        aria-label={props['aria-label'] ?? (field ? undefined : label)}
        {...props}
        aria-describedby={group['aria-describedby']}
      >
        {stars.map((star) => (
          <label key={star} className="cu-rating__star">
            <input
              type="radio"
              name={name ?? field?.name ?? groupName}
              value={star}
              checked={star === current}
              disabled={disabled}
              aria-label={messages.stars(star)}
              onChange={() => setCurrent(star)}
            />
            <Icon icon={Star} size={size} className={cx('cu-rating__icon', star <= current && 'cu-rating__icon--on')} />
          </label>
        ))}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
