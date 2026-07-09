export function getTodayCalendarDate(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function isSameCalendarDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function startOfWeekMon(date: Date): Date {
  const d = new Date(date);
  const jsDay = d.getDay();
  const monIndex = (jsDay + 6) % 7;
  d.setDate(d.getDate() - monIndex);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function endOfWeekSun(date: Date): Date {
  const start = startOfWeekMon(date);
  const e = new Date(start);
  e.setDate(start.getDate() + 6);
  e.setHours(23, 59, 59, 999);
  return e;
}

export function monthVisibleStart(m: Date): Date {
  const first = new Date(m.getFullYear(), m.getMonth(), 1);
  return startOfWeekMon(first);
}

export function monthVisibleEnd(m: Date): Date {
  const last = new Date(m.getFullYear(), m.getMonth() + 1, 0);
  return endOfWeekSun(last);
}

export function fitsRangeInMonth(
  m: Date,
  a: Date | null,
  b: Date | null,
): boolean {
  if (!a || !b) return false;
  const vs = monthVisibleStart(m).getTime();
  const ve = monthVisibleEnd(m).getTime();
  const fromT = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
  const toT = new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
  return fromT >= vs && toT <= ve;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function addMonths(date: Date, months: number): Date {
  const d = new Date(date.getFullYear(), date.getMonth() + months, 1);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Signed month offset: a minus b (e.g. Aug vs Jun → 2, Jul vs Jun → 1). */
export function compareMonth(a: Date, b: Date): number {
  return (
    a.getFullYear() * 12 + a.getMonth() - (b.getFullYear() * 12 + b.getMonth())
  );
}

export function isSameMonth(a: Date, b: Date): boolean {
  return compareMonth(a, b) === 0;
}

export function startOfMonth(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  d.setHours(0, 0, 0, 0);
  return d;
}

const MONTHS_LONG = [
  "Января",
  "Февраля",
  "Марта",
  "Апреля",
  "Мая",
  "Июня",
  "Июля",
  "Августа",
  "Сентября",
  "Октября",
  "Ноября",
  "Декабря",
];

const MONTHS_SHORT = [
  "Янв.",
  "Фев.",
  "Мар.",
  "Апр.",
  "Май",
  "Июн.",
  "Июл.",
  "Авг.",
  "Сен.",
  "Окт.",
  "Ноя.",
  "Дек.",
];

const MONTHS_FOOTER = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

export function formatRuDate(d: Date): string {
  return `${d.getDate()} ${MONTHS_LONG[d.getMonth()]}`;
}

export function formatRuDateShort(d: Date): string {
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

export function formatRuDateFooter(d: Date): string {
  return `${MONTHS_FOOTER[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function formatMonthYear(d: Date): string {
  return `${MONTHS_FOOTER[d.getMonth()]} ${d.getFullYear()}`;
}

/** `YYYY-MM-DD` → local calendar date (for `<input type="date">` and API). */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const WEEKDAY_LABELS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function getCalendarCells(month: Date): Date[] {
  const start = monthVisibleStart(month);
  const end = monthVisibleEnd(month);
  const cells: Date[] = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    cells.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return cells;
}

export function isDateInRange(
  day: Date,
  from: Date | null,
  to: Date | null,
): boolean {
  if (!from || !to) return false;
  const t = new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate(),
  ).getTime();
  const a = new Date(
    from.getFullYear(),
    from.getMonth(),
    from.getDate(),
  ).getTime();
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate()).getTime();
  return t >= Math.min(a, b) && t <= Math.max(a, b);
}
