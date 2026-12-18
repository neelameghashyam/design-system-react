import { Check, ChevronDown } from 'lucide-react';
import { Popover, Select as RadixSelect } from 'radix-ui';
import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useMessages, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import { flatten, toGroups, type OptionItem, type Options } from '../../internal/options';
import type { IconSource, Size } from '../../internal/types';

interface SelectBaseProps {
  items: Options;
  placeholder?: string;
  size?: Size;
  icon?: IconSource;
  disabled?: boolean;
  required?: boolean;
  /** Name for forms. */
  name?: string;
  error?: string;
  id?: string;
  /** Shown when there are no options. */
  emptyText?: ReactNode;
  /** Renders an option, instead of its icon, label and description. */
  renderItem?: (item: OptionItem) => ReactNode;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface SingleSelectProps extends SelectBaseProps {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
}

export interface MultipleSelectProps extends SelectBaseProps {
  /** Lets several options be chosen. */
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type SelectProps = SingleSelectProps | MultipleSelectProps;

function ItemContent({ item, renderItem }: { item: OptionItem; renderItem?: ((item: OptionItem) => ReactNode) | undefined }) {
  if (renderItem) return renderItem(item);
  return (
    <>
      {renderIcon(item.icon, 'sm', 'cu-menu__icon')}
      {item.label}
      {item.description && <span className="cu-menu__description">{item.description}</span>}
    </>
  );
}

/** Chooses one option, or several with `multiple`, from a list that opens from a button. */
export function Select(props: SelectProps) {
  return props.multiple ? <MultiSelect {...props} /> : <SingleSelect {...props} />;
}

function SingleSelect({ items, value, defaultValue, onValueChange, placeholder, size = 'md', icon, disabled, required, name, error, id, emptyText, renderItem, className, ...props }: SingleSelectProps) {
  const messages = useMessages();
  const text = useText({ placeholder }, { placeholder: 'select' });
  const { control, errorId, invalid, field } = useField({ error, id, required, 'aria-describedby': props['aria-describedby'] });
  const groups = toGroups(items);

  return (
    <div className={cx('cu-control-wrap', className)}>
      <RadixSelect.Root
        value={value === undefined ? undefined : (value ?? '')}
        defaultValue={defaultValue ?? undefined}
        onValueChange={onValueChange}
        name={name ?? field?.name}
        disabled={disabled}
        required={control['aria-required']}
      >
        <RadixSelect.Trigger
          className={cx('cu-control cu-select', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
          aria-label={props['aria-label']}
          {...control}
          name={undefined}
        >
          {renderIcon(icon, 'md', 'cu-input__icon')}
          <span className="cu-select__value">
            <RadixSelect.Value placeholder={<span className="cu-select__value--empty">{text.placeholder}</span>} />
          </span>
          <RadixSelect.Icon asChild>
            <Icon icon={ChevronDown} className="cu-input__icon" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content className="cu-menu cu-menu--match-trigger cu-select__content" position="popper" sideOffset={4} collisionPadding={8}>
            <RadixSelect.Viewport>
              {groups.map((group, index) => (
                <RadixSelect.Group key={index}>
                  {group.label && <RadixSelect.Label className="cu-menu__label">{group.label}</RadixSelect.Label>}
                  {group.items.map((item) => (
                    <RadixSelect.Item key={item.value} value={item.value} disabled={item.disabled} textValue={item.label} className="cu-menu__item">
                      <span className="cu-menu__check">
                        <RadixSelect.ItemIndicator>
                          <Icon icon={Check} size="sm" />
                        </RadixSelect.ItemIndicator>
                      </span>
                      <span className="cu-menu__text">
                        {renderItem ? (
                          renderItem(item)
                        ) : (
                          <>
                            {renderIcon(item.icon, 'sm', 'cu-menu__icon')}
                            <RadixSelect.ItemText>{item.label}</RadixSelect.ItemText>
                            {item.description && <span className="cu-menu__description">{item.description}</span>}
                          </>
                        )}
                      </span>
                    </RadixSelect.Item>
                  ))}
                </RadixSelect.Group>
              ))}
              {!items.length && <div className="cu-menu__empty">{emptyText ?? messages.noOptions}</div>}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
      <FieldError id={errorId} error={error} />
    </div>
  );
}

function MultiSelect({ items, value, defaultValue = [], onValueChange, placeholder, size = 'md', icon, disabled, required, name, error, id, emptyText, renderItem, className, ...props }: MultipleSelectProps) {
  const messages = useMessages();
  const text = useText({ placeholder }, { placeholder: 'select' });
  const [selected, setSelected] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const { control, errorId, invalid, field } = useField({ error, id, required, 'aria-describedby': props['aria-describedby'] });
  const list = useRef<HTMLDivElement>(null);
  const all = flatten(items);
  const chosen = all.filter((item) => selected.includes(item.value));

  const toggle = (item: OptionItem) => {
    if (item.disabled) return;
    const next = selected.includes(item.value) ? selected.filter((v) => v !== item.value) : [...selected, item.value];
    setSelected(all.map((option) => option.value).filter((v) => next.includes(v)));
  };

  const options = () => [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const all = options();
    const index = all.indexOf(document.activeElement as HTMLElement);
    const move = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: all.length - 1 }[event.key];
    if (move !== undefined) {
      event.preventDefault();
      all[Math.max(0, Math.min(all.length - 1, move))]?.focus();
    }
  };

  return (
    <div className={cx('cu-control-wrap', className)}>
      <Popover.Root>
        <Popover.Trigger
          className={cx('cu-control cu-select', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
          disabled={disabled}
          // Named by its label, not by the options it shows, like a native select.
          role="combobox"
          aria-haspopup="listbox"
          aria-label={props['aria-label']}
          {...control}
          name={undefined}
        >
          {renderIcon(icon, 'md', 'cu-input__icon')}
          <span className={cx('cu-select__value', !chosen.length && 'cu-select__value--empty')}>
            {chosen.length ? chosen.map((item) => item.label).join(', ') : text.placeholder}
          </span>
          <Icon icon={ChevronDown} className="cu-input__icon" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            className="cu-menu cu-menu--match-trigger cu-select__content"
            align="start"
            sideOffset={4}
            collisionPadding={8}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              options()[0]?.focus();
            }}
          >
            <div ref={list} role="listbox" aria-multiselectable="true" aria-label={props['aria-label']} aria-labelledby={field?.labelId} tabIndex={-1} onKeyDown={onKeyDown}>
              {toGroups(items).map((group, index) => (
                <div key={index} role="group" aria-label={group.label}>
                  {group.label && (
                    <div className="cu-menu__label" aria-hidden="true">
                      {group.label}
                    </div>
                  )}
                  {group.items.map((item) => {
                    const on = selected.includes(item.value);
                    return (
                      <div
                        key={item.value}
                        role="option"
                        tabIndex={-1}
                        aria-selected={on}
                        aria-disabled={item.disabled || undefined}
                        data-disabled={item.disabled ? '' : undefined}
                        className="cu-menu__item cu-select__option"
                        onClick={() => toggle(item)}
                        onKeyDown={(event) => {
                          if (event.key === ' ' || event.key === 'Enter') {
                            event.preventDefault();
                            toggle(item);
                          }
                        }}
                      >
                        <span className="cu-menu__check">{on && <Icon icon={Check} size="sm" />}</span>
                        <span className="cu-menu__text">
                          <ItemContent item={item} renderItem={renderItem} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
              {!items.length && <div className="cu-menu__empty">{emptyText ?? messages.noOptions}</div>}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {(name ?? field?.name) && selected.map((v) => <input key={v} type="hidden" name={name ?? field?.name} value={v} />)}
      <FieldError id={errorId} error={error} />
    </div>
  );
}
