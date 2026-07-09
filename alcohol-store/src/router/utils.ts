import { type LocationQueryValue } from 'vue-router';
import { getNum } from '~/shared/lib/formatter/num.ts';

export function getQueryValue(
  type: 'string',
  value: LocationQueryValue | LocationQueryValue[],
  defaultValue?: string,
): string;
export function getQueryValue(
  type: 'number',
  value: LocationQueryValue | LocationQueryValue[],
  defaultValue?: number,
): number;

export function getQueryValue(
  type: 'string' | 'number',
  value: LocationQueryValue | LocationQueryValue[],
  defaultValue?: string | number,
): string | number {
  const fallback = defaultValue ?? (type === 'string' ? '' : 1);

  if (!value) return fallback;

  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return fallback;

  return type === 'string' ? String(raw) : getNum(raw);
}
