import { PromotionFromServer } from '../model';
import { getDateWithMonth } from '@/shared/lib/date.ts';

export function getFormattedDate({ startDate, endDate }: PromotionFromServer) {
  if (!startDate || !endDate) return '';

  const start = new Date(startDate);
  const end = new Date(endDate);

  return `С ${start.getDate()} по ${getDateWithMonth(end)}`;
}
