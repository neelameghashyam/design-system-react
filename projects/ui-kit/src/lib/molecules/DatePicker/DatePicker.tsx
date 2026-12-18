import { Calendar as CalendarIcon } from 'lucide-react';
import { Popover } from 'radix-ui';
import { useRef, useState, type ComponentProps } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useLocale, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { formatShort, parseShort, shortPattern, type DateRange } from '../../internal/dates';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { Size } from '../../internal/types';
import { Calendar } from '../Calendar/Calendar';

interface DatePickerBaseProps {
  min?: string;
  max?: string;
  isDisabled?: (date: string) => boolean;
  locale?: string;
  size?: Size;
  disabled?: boolean;
  required?: boolean;
  /** Name for forms. A range sends `name-start` and `name-end`. */
  name?: string;
  id?: string;
  error?: string;
  openLabel?: string;
  startLabel?: string;
  endLabel?: string;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface SingleDatePickerProps extends DatePickerBaseProps {
  range?: false;
  /** An ISO date such as "2026-01-31". */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

export interface RangeDatePickerProps extends DatePickerBaseProps {
  range: true;
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (value: DateRange) => void;
}

export type DatePickerProps = SingleDatePickerProps | RangeDatePickerProps;

interface DateTextProps extends Omit<ComponentProps<'input'>, 'value' | 'onChange'> {
  value: string | null;
  lang: string;
  min?: string | undefined;
  max?: string | undefined;
  isDisabled?: ((date: string) => boolean) | undefined;
  onCommit: (value: string | null) => void;
}

/** A date typed the way the locale writes it. Something that is not a date it can take goes back. */
function DateText({ value, lang, min, max, isDisabled, onCommit, ...props }: DateTextProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    if (!draft.trim()) return onCommit(null);
    const iso = parseShort(draft, lang);
    if (iso && !(min && iso < min) && !(max && iso > max) && !isDisabled?.(iso)) onCommit(iso);
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      className="cu-control__native cu-date-picker__input"
      placeholder={shortPattern(lang)}
      value={draft ?? (value ? formatShort(value, lang) : '')}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => event.key === 'Enter' && commit()}
      {...props}
    />
  );
}

/** A date, or a range of dates, typed or chosen from a calendar. */
export function DatePicker(props: DatePickerProps) {
  const { min, max, isDisabled, locale, size = 'md', disabled = false, required, name, id, error, openLabel, startLabel, endLabel, className } = props;
  const lang = useLocale(locale);
  const text = useText({ openLabel, startLabel, endLabel }, { openLabel: 'openCalendar', startLabel: 'startDate', endLabel: 'endDate' });
  const { control, group, errorId, invalid, field } = useField({ error, id, required, 'aria-describedby': props['aria-describedby'] });
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllableState<string | DateRange | null>({
    value: props.value,
    defaultValue: props.defaultValue ?? null,
    onChange: props.onValueChange as ((value: string | DateRange | null) => void) | undefined,
  });
  const fieldName = name ?? field?.name;
  const range = props.range ? ((value as DateRange | null) ?? { start: null, end: null }) : null;
  const shared = { lang, min, max, isDisabled, disabled };

  return (
    <div className={cx('cu-control-wrap', className)}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Anchor asChild>
          <div
            className={cx('cu-control cu-date-picker', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
            {...(range ? { role: 'group', ...group, 'aria-label': props['aria-label'] } : {})}
          >
            {range ? (
              <>
                <DateText {...shared} id={control.id} aria-label={text.startLabel} value={range.start} onCommit={(start) => setValue({ ...range, start })} />
                <span aria-hidden="true">–</span>
                <DateText {...shared} aria-label={text.endLabel} value={range.end} onCommit={(end) => setValue({ ...range, end })} />
              </>
            ) : (
              <DateText {...shared} aria-label={props['aria-label']} {...control} name={undefined} value={value as string | null} onCommit={setValue} />
            )}
            <Popover.Trigger className="cu-control__button cu-date-picker__open" aria-label={text.openLabel} disabled={disabled}>
              <Icon icon={CalendarIcon} />
            </Popover.Trigger>
          </div>
        </Popover.Anchor>
        <Popover.Portal>
          <Popover.Content
            ref={panel}
            className="cu-menu cu-date-picker__panel"
            align="end"
            sideOffset={4}
            collisionPadding={8}
            aria-label={text.openLabel}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              panel.current?.querySelector<HTMLElement>('.cu-calendar__day[tabindex="0"]')?.focus();
            }}
          >
            {range ? (
              <Calendar
                range
                locale={lang}
                min={min}
                max={max}
                isDisabled={isDisabled}
                value={range.start && range.end ? range : null}
                defaultMonth={range.start ?? undefined}
                onValueChange={(next) => {
                  setValue(next);
                  setOpen(false);
                }}
              />
            ) : (
              <Calendar
                locale={lang}
                min={min}
                max={max}
                isDisabled={isDisabled}
                value={value as string | null}
                onValueChange={(next) => {
                  setValue(next);
                  setOpen(false);
                }}
              />
            )}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {fieldName &&
        (range ? (
          <>
            <input type="hidden" name={`${fieldName}-start`} value={range.start ?? ''} disabled={disabled} />
            <input type="hidden" name={`${fieldName}-end`} value={range.end ?? ''} disabled={disabled} />
          </>
        ) : (
          <input type="hidden" name={fieldName} value={(value as string | null) ?? ''} disabled={disabled} />
        ))}
      <FieldError id={errorId} error={error} />
    </div>
  );
}
