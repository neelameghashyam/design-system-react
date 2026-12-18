/**
 * Dates are ISO strings such as "2026-01-31" everywhere in the kit: they have no time zone,
 * survive JSON and compare as text. These helpers work on them in UTC, so a day never shifts.
 */

/** Two ISO dates. A range being typed may have one of them only. */
export interface DateRange {
  start: string | null;
  end: string | null;
}

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** The date of an ISO string, at midnight UTC, or null for anything that is not a real day. */
export function parseIso(value: string | null | undefined): Date | null {
  const match = value ? ISO.exec(value) : null;
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
}

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Today where the user is. */
export function todayIso(): string {
  const now = new Date();
  return toIso(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

function utc(iso: string): Date {
  return parseIso(iso) ?? new Date(0);
}

export function addDays(iso: string, days: number): string {
  const date = utc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
}

/** Keeps the day, or the month's last day when the month is shorter. */
export function addMonths(iso: string, months: number): string {
  const date = utc(iso);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, last));
  return toIso(date);
}

export function startOfMonth(iso: string): string {
  return `${iso.slice(0, 7)}-01`;
}

/** 0 for Sunday to 6 for Saturday. */
export function weekday(iso: string): number {
  return utc(iso).getUTCDay();
}

/** The day weeks start on in a locale, 0 for Sunday. */
export function firstDayOfWeek(locale: string): number {
  try {
    const info = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
    const firstDay = info.getWeekInfo?.().firstDay ?? info.weekInfo?.firstDay;
    if (firstDay) return firstDay % 7;
  } catch {
    // An unknown locale falls back below.
  }
  return /^en-(US|CA)|^(ja|ko|zh|he|pt-BR)/.test(locale) ? 0 : 1;
}

/** Formats an ISO date in a locale, without moving it to another day. */
export function formatIso(iso: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(utc(iso));
}

const numeric: Intl.DateTimeFormatOptions = { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' };

/** A date the short way people type it in a locale, such as "31/01/2026" in British English. */
export function formatShort(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, numeric).format(utc(iso));
}

/** What a short date looks like in a locale, such as "dd/mm/yyyy", for a placeholder. */
export function shortPattern(locale: string): string {
  const names: Record<string, string> = { day: 'dd', month: 'mm', year: 'yyyy' };
  return new Intl.DateTimeFormat(locale, numeric)
    .formatToParts(new Date(Date.UTC(2026, 0, 31)))
    .map((part) => names[part.type] ?? part.value)
    .join('');
}

/** Reads a date typed in a locale's order, such as "31.1.2026" in German, as ISO. */
export function parseShort(text: string, locale: string): string | null {
  const numbers = text.match(/\d+/g);
  if (!numbers || numbers.length !== 3) return null;
  const order = new Intl.DateTimeFormat(locale, numeric)
    .formatToParts(new Date(Date.UTC(2026, 0, 31)))
    .map((part) => part.type)
    .filter((type) => type === 'day' || type === 'month' || type === 'year');
  const parts: Record<string, number> = {};
  order.forEach((type, index) => (parts[type] = Number(numbers[index])));
  const year = (parts.year ?? 0) < 100 ? 2000 + (parts.year ?? 0) : (parts.year ?? 0);
  const iso = `${String(year).padStart(4, '0')}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
  return parseIso(iso) ? iso : null;
}
