import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Direction } from 'radix-ui';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useLocale, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { addDays, addMonths, firstDayOfWeek, formatIso, startOfMonth, todayIso, weekday, type DateRange } from '../../internal/dates';

export type { DateRange } from '../../internal/dates';

interface CalendarBaseProps {
  /** The earliest day that can be chosen, as an ISO date. */
  min?: string;
  max?: string;
  /** Days that can't be chosen. */
  isDisabled?: (date: string) => boolean;
  /** Sets the language and the first day of the week, for example "de-DE". */
  locale?: string;
  /** How many months to show side by side. */
  months?: number;
  /** The month to show first when nothing is chosen. Default: this month. */
  defaultMonth?: string;
  disabled?: boolean;
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

export interface SingleCalendarProps extends CalendarBaseProps {
  range?: false;
  /** An ISO date such as "2026-01-31". */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
}

export interface RangeCalendarProps extends CalendarBaseProps {
  /** Chooses a first and a last day. */
  range: true;
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  /** Called once both days are chosen, so apps never see half a range. */
  onValueChange?: (value: { start: string; end: string }) => void;
}

export type CalendarProps = SingleCalendarProps | RangeCalendarProps;

const clamp = (iso: string, min?: string, max?: string) => (min && iso < min ? min : max && iso > max ? max : iso);

/** A month grid to choose a day, or a range of days, with the keyboard or the pointer. */
export function Calendar(props: CalendarProps) {
  const { min, max, isDisabled, locale, months = 1, defaultMonth, disabled = false, label, previousLabel, nextLabel, className } = props;
  const lang = useLocale(locale);
  const dir = Direction.useDirection();
  const text = useText({ label, previousLabel, nextLabel }, { label: 'chooseDate', previousLabel: 'previousMonth', nextLabel: 'nextMonth' });
  const [selected, setSelected] = useControllableState<string | DateRange | null>({
    value: props.value,
    defaultValue: props.defaultValue ?? null,
    onChange: props.onValueChange as ((value: string | DateRange | null) => void) | undefined,
  });

  const range = props.range ? ((selected as DateRange | null) ?? { start: null, end: null }) : null;
  const single = props.range ? null : (selected as string | null);
  const [anchor, setAnchor] = useState<string | null>(null);
  const [focused, setFocused] = useState(() => clamp(single ?? range?.start ?? defaultMonth ?? todayIso(), min, max));
  const [month, setMonth] = useState(() => startOfMonth(focused));
  const grid = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-date="${focused}"]`)?.focus();
  }, [focused]);

  const lastMonth = addMonths(month, months - 1);
  const show = (iso: string, keyboard: boolean) => {
    const day = clamp(iso, min, max);
    if (day < month) setMonth(startOfMonth(day));
    else if (day.slice(0, 7) > lastMonth.slice(0, 7)) setMonth(startOfMonth(addMonths(day, -(months - 1))));
    moveFocus.current = keyboard;
    setFocused(day);
  };

  const turn = (by: number) => {
    setMonth(addMonths(month, by));
    setFocused(clamp(addMonths(focused, by), min, max));
  };

  const unavailable = (iso: string) => (min !== undefined && iso < min) || (max !== undefined && iso > max) || !!isDisabled?.(iso);

  const choose = (iso: string) => {
    if (disabled || unavailable(iso)) return;
    show(iso, false);
    if (!props.range) return setSelected(iso);
    if (!anchor) return setAnchor(iso);
    const [start, end] = anchor < iso ? [anchor, iso] : [iso, anchor];
    setAnchor(null);
    setSelected({ start, end });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const back = dir === 'rtl' ? 1 : -1;
    const start = (firstDayOfWeek(lang) + 7) % 7;
    const offset = (weekday(focused) - start + 7) % 7;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focused, back),
      ArrowRight: () => addDays(focused, -back),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -offset),
      End: () => addDays(focused, 6 - offset),
      PageUp: () => addMonths(focused, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    show(move(), true);
  };

  // While a range is being chosen, it reaches to the focused day.
  const [from, to] = range
    ? anchor
      ? anchor < focused
        ? [anchor, focused]
        : [focused, anchor]
      : [range.start, range.end]
    : [single, single];
  const today = todayIso();
  const firstDay = firstDayOfWeek(lang);
  const monthList = Array.from({ length: months }, (_, i) => addMonths(month, i));
  const heading =
    months > 1
      ? new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).formatRange(new Date(`${month}T00:00Z`), new Date(`${lastMonth}T00:00Z`))
      : formatIso(month, lang, { month: 'long', year: 'numeric' });
  // A week that starts on the locale's first day, from any Sunday.
  const weekdays = Array.from({ length: 7 }, (_, i) => addDays('2026-01-04', (firstDay + i) % 7));

  return (
    <div className={cx('cu-calendar', props.range ? 'cu-calendar--range' : 'cu-calendar--single', disabled && 'cu-calendar--disabled', className)} role="group" aria-label={text.label}>
      <div className="cu-calendar__header">
        <button type="button" className="cu-control__button" aria-label={text.previousLabel} disabled={disabled || (!!min && month <= startOfMonth(min))} onClick={() => turn(-1)}>
          <Icon icon={ChevronLeft} flip />
        </button>
        <span className="cu-calendar__heading" aria-live="polite">
          {heading}
        </span>
        <button type="button" className="cu-control__button" aria-label={text.nextLabel} disabled={disabled || (!!max && lastMonth >= startOfMonth(max))} onClick={() => turn(1)}>
          <Icon icon={ChevronRight} flip />
        </button>
      </div>
      <div className="cu-calendar__months" ref={grid}>
        {monthList.map((first) => {
          const lead = (weekday(first) - firstDay + 7) % 7;
          const start = addDays(first, -lead);
          const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));
          const weeks = Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7));
          const tabbable = focused.slice(0, 7) === first.slice(0, 7) ? focused : null;
          return (
            <table key={first} role="grid" className="cu-calendar__grid" aria-label={formatIso(first, lang, { month: 'long', year: 'numeric' })} onKeyDown={onKeyDown}>
              <thead aria-hidden="true">
                <tr>
                  {weekdays.map((day) => (
                    <th key={day} className="cu-calendar__weekday" scope="col">
                      {formatIso(day, lang, { weekday: 'short' })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week) => (
                  <tr key={week[0]}>
                    {week.map((day) => {
                      if (day.slice(0, 7) !== first.slice(0, 7)) return <td key={day} className="cu-calendar__cell" />;
                      const isSelected = !!from && !!to && day >= from && day <= to;
                      const off = unavailable(day);
                      return (
                        <td key={day} className="cu-calendar__cell" role="gridcell" aria-selected={isSelected}>
                          <button
                            type="button"
                            className={cx(
                              'cu-calendar__day',
                              isSelected && 'cu-calendar__day--selected',
                              (day === from || day === to) && 'cu-calendar__day--edge'
                            )}
                            data-date={day}
                            tabIndex={day === tabbable && !disabled ? 0 : -1}
                            disabled={disabled}
                            aria-disabled={off || undefined}
                            aria-current={day === today ? 'date' : undefined}
                            aria-label={formatIso(day, lang, { dateStyle: 'full' })}
                            onClick={() => choose(day)}
                            onFocus={() => day !== focused && setFocused(day)}
                          >
                            {formatIso(day, lang, { day: 'numeric' })}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })}
      </div>
    </div>
  );
}
