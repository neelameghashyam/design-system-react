import { RadioGroup as RadixRadioGroup } from 'radix-ui';
import { useId, type ReactNode } from 'react';
import { renderIcon } from '../../atoms/Icon/Icon';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { OptionItem } from '../../internal/options';

export interface RadioGroupProps {
  items: OptionItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  /** `card` puts each option in a box, for choices that need a description. */
  variant?: 'list' | 'card';
  disabled?: boolean;
  /** Name for forms. */
  name?: string;
  error?: string;
  /** Extra content for an option, before its label. */
  renderItem?: (item: OptionItem) => ReactNode;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

/** Several options, exactly one of which can be chosen. Arrow keys move between them. */
export function RadioGroup({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  variant = 'list',
  disabled,
  name,
  error,
  renderItem,
  className,
  ...props
}: RadioGroupProps) {
  const baseId = useId();
  const { group, errorId, field, invalid, required } = useField({ error, name, 'aria-describedby': props['aria-describedby'] });
  return (
    <div className="cu-control-wrap">
      <RadixRadioGroup.Root
        className={cx('cu-radio-group', `cu-radio-group--${orientation}`, `cu-radio-group--${variant}`, className)}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        orientation={orientation}
        disabled={disabled}
        name={name ?? field?.name}
        required={required}
        {...group}
        aria-label={props['aria-label']}
        aria-invalid={invalid || undefined}
      >
        {items.map((item, index) => (
          <label key={item.value} className={cx('cu-radio', (disabled || item.disabled) && 'cu-radio--disabled')}>
            <RadixRadioGroup.Item
              className="cu-radio__dot"
              value={item.value}
              disabled={item.disabled}
              aria-labelledby={`${baseId}-${index}`}
              aria-describedby={item.description ? `${baseId}-${index}-description` : undefined}
            >
              <RadixRadioGroup.Indicator className="cu-radio__indicator" />
            </RadixRadioGroup.Item>
            {renderItem ? renderItem(item) : renderIcon(item.icon, 'md')}
            <span className="cu-radio__text">
              <span id={`${baseId}-${index}`}>{item.label}</span>
              {item.description && (
                <span id={`${baseId}-${index}-description`} className="cu-radio__description">
                  {item.description}
                </span>
              )}
            </span>
          </label>
        ))}
      </RadixRadioGroup.Root>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
