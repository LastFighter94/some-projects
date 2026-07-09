import { LocationQueryValue } from 'vue-router';
import { getNum } from '@/shared/lib/formatter';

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
  if (type === 'string') {
    return value && !Array.isArray(value) ? value : defaultValue || '';
  }

  return value && !Array.isArray(value) ? getNum(value) : defaultValue || 1;
}
