import type { ComponentProps } from 'react';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import { FieldContext, useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { OptionItem } from '../../internal/options';
import type { Size } from '../../internal/types';

export type { OptionGroup, OptionItem, Options } from '../../internal/options';

export interface CheckboxGroupProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  items: OptionItem[];
  /** Values of the checked items. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  orientation?: 'vertical' | 'horizontal';
  size?: Size;
  disabled?: boolean;
  /** Name of the checkboxes, for forms. */
  name?: string;
  error?: string;
}

/** Several options, any number of which can be chosen. */
export function CheckboxGroup({ items, value, defaultValue = [], onValueChange, orientation = 'vertical', size = 'md', disabled, name, error, className, ...props }: CheckboxGroupProps) {
  const [checked, setChecked] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const { group, errorId, field } = useField({ error, name, 'aria-describedby': props['aria-describedby'] });

  const toggle = (item: string, on: boolean) =>
    setChecked(on ? items.map((option) => option.value).filter((v) => v === item || checked.includes(v)) : checked.filter((v) => v !== item));

  return (
    <div className="cu-control-wrap">
      <div role="group" className={cx('cu-checkbox-group', `cu-checkbox-group--${orientation}`, className)} {...group} {...props} aria-describedby={group['aria-describedby']}>
        {/* The checkboxes are named by their own labels, not by the field around the group. */}
        <FieldContext.Provider value={null}>
          {items.map((item) => (
            <Checkbox
              key={item.value}
              name={name ?? field?.name}
              value={item.value}
              checked={checked.includes(item.value)}
              onCheckedChange={(on) => toggle(item.value, on)}
              label={item.label}
              description={item.description}
              size={size}
              disabled={disabled || item.disabled}
            />
          ))}
        </FieldContext.Provider>
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
