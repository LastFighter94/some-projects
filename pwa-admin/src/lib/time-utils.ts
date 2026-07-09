function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export type ParsedTime = {
  hours: number;
  minutes: number;
  seconds: number;
};

export function parseTime(value: string): ParsedTime | null {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value.trim());
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = match[3] !== undefined ? Number(match[3]) : 0;

  if (
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59 ||
    seconds < 0 ||
    seconds > 59
  ) {
    return null;
  }

  return { hours, minutes, seconds };
}

export function toTimeString(
  hours: number,
  minutes: number,
  seconds = 0,
): string {
  return `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
}

export function formatTimeLabel(value: string): string {
  const parsed = parseTime(value);
  if (!parsed) return value;
  return toTimeString(parsed.hours, parsed.minutes, parsed.seconds);
}

export function range(count: number): number[] {
  return Array.from({ length: count }, (_, i) => i);
}
