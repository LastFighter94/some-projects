import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { getDateWithMonth } from '@/shared/lib/date.ts';

type ParsedDuration =
  | ({ offsetDate: Date } & Record<
      'days' | 'hours' | 'minutes' | 'seconds',
      number
    >)
  | null;

type FormattedText =
  | { isDate: true; dateWithMonth: string; shortDate: string }
  | { isDate: false; time: string };

/** Регулярное выражение (такое же, как на бэкенде, но с якорями) */
const DURATION_REGEX = /^(?:(\d+)d)?(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/;

const MS = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
} as const;

export function getFormattedShippingTime(shippingTime: string) {
  const parsedDuration = parseDuration(shippingTime);
  const formattedText = getFormattedText(parsedDuration);

  return parsedDuration && formattedText
    ? { parsedDuration, formattedText }
    : null;
}

/**
 * Форматирует текст в двух вариантах:
 * { dateWithMonth: '21 января'; shortDate: '21.01.2025') }
 * или { time: '1 час 15 минут' | '15 минут' }
 */
function getFormattedText(
  parsedDuration: ParsedDuration,
): FormattedText | null {
  if (!parsedDuration) return null;

  const { offsetDate, days, hours, minutes } = parsedDuration;

  if (days) {
    return {
      isDate: true,
      dateWithMonth: getDateWithMonth(offsetDate),
      shortDate: offsetDate.toLocaleDateString(),
    };
  }

  const time: string[] = [];

  if (hours) {
    time.push(`${hours} ${declensionOfNum(hours, ['час', 'часа', 'часов'])}`);
  }

  if (minutes) {
    time.push(
      `${minutes} ${declensionOfNum(minutes, ['минуту', 'минуты', 'минут'])}`,
    );
  }

  return {
    isDate: false,
    time: time.join(' '),
  };
}

/**
 * Преобразует строку длительности в объект Date
 * @param duration Строка формата '1d2h30m'
 * @param baseDate Дата, от которой считать (по умолчанию сейчас)
 * @returns Объект { offsetDate, ... } или null, если формат неверный
 */
function parseDuration(
  duration: string,
  baseDate: Date = new Date(),
): ParsedDuration {
  const match = DURATION_REGEX.exec(duration);

  if (!match || duration === '') return null;

  const [, d, h, m, s] = match;
  const days = d ? parseInt(d, 10) : 0;
  const hours = h ? parseInt(h, 10) : 0;
  const minutes = m ? parseInt(m, 10) : 0;
  const seconds = s ? parseInt(s, 10) : 0;

  const totalOffsetMs =
    days * MS.DAY + hours * MS.HOUR + minutes * MS.MINUTE + seconds * MS.SECOND;

  if (totalOffsetMs === 0) return null;

  return {
    offsetDate: new Date(baseDate.getTime() + totalOffsetMs),
    days,
    hours,
    minutes,
    seconds,
  };
}
