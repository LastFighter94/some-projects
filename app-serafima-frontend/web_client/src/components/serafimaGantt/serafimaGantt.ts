import dayjs, { ManipulateType, OpUnitType } from 'dayjs';
import minMax from 'dayjs/plugin/minMax';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';

import { ZoomSetting } from './models';

dayjs.extend(minMax);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

/**
 * Возвращает диапазон дат, округленный к началу и концу переданного unit.
 * @param {string | Date} startDate - Начальная дата.
 * @param {string | Date} endDate - Конечная дата.
 * @param {string} unit - Единица измерения ('day', 'week', 'month', 'year').
 * @returns {Object} - Объект с начальной и конечной датами.
 */
export function getRoundedDateRange(
  startDate: string,
  endDate: string,
  unit: OpUnitType,
) {
  const validUnits = ['day', 'week', 'month', 'year'];

  if (!validUnits.includes(unit)) {
    throw new Error(`Unit must be one of ${validUnits.join(', ')}`);
  }

  const begin = dayjs(startDate).startOf(unit);
  const end = dayjs(endDate).endOf(unit);

  return { begin, end };
}

/**
 * Функция для расчета разницы в выбранных единицах
 * @param {string | Date} startDate - Начальная дата.
 * @param {string | Date} endDate - Конечная дата.
 * @param {string} unit - Единица измерения ('day', 'week', 'month', 'year').
 * @returns {number} - число в выбранной единице вермени.
 */
export function getRangeDifference(
  startDate: string,
  endDate: string,
  unit: OpUnitType,
) {
  const begin = dayjs(startDate).startOf('day');
  const end = dayjs(endDate).endOf('day');

  return end.diff(begin, unit) + 1;
}

/**
 * Функция для расчета ширины бара на основе даты начала, даты конца и размера одного юнита в пикселях.
 * @param {string} begin - Дата начала.
 * @param {string} end - Дата конца.
 * @param {number} monthSizeInPixels - Размер одного юнита в пикселях.
 * @returns {number} - Ширина бара в пикселях.
 */
export function calculateBarSize(
  begin: string,
  end: string,
  unitSizeInPixels: number,
  unit: OpUnitType,
) {
  const subUnit = unit === 'year' ? 'month' : 'day';

  const start = dayjs(begin).startOf('day');
  const finish = dayjs(end).startOf('day');

  const fullUnits = finish.diff(start, unit);

  const adjustedStart = start.add(fullUnits, unit as ManipulateType);
  const remainingDays = finish.diff(adjustedStart, subUnit);

  // TODO: пересчитать для разных величин
  const averageDaysCountMap: Partial<Record<OpUnitType, number>> = {
    day: 1,
    week: 7,
    month: 30.44,
    year: 365,
  };
  const average = averageDaysCountMap[unit] ?? 1;
  const remainingUnit = remainingDays / average;

  const result = (fullUnits + remainingUnit) * unitSizeInPixels;
  return Math.round(result);
}

export function calculateBarWidth(
  begin: string,
  end: string,
  unitSizeInPixels: number,
  unit: OpUnitType,
) {
  const start = dayjs(begin).startOf('day');
  const finish = dayjs(end).add(1, 'day').startOf('day');

  return calculateBarSize(
    start.format('YYYY-MM-DD'),
    finish.format('YYYY-MM-DD'),
    unitSizeInPixels,
    unit,
  );
}

export function calculateBarLeft(
  begin: string,
  end: string,
  unitSizeInPixels: number,
  unit: OpUnitType,
) {
  const start = dayjs(begin).startOf('day');
  const finish = dayjs(end).startOf('day');

  return calculateBarSize(
    start.format('YYYY-MM-DD'),
    finish.format('YYYY-MM-DD'),
    unitSizeInPixels,
    unit,
  );
}

export function getZoomSetting(zoom: 'day' | 'week' | 'month' | 'year') {
  const zoomMonth: ZoomSetting = {
    baseZoom: 'month',
    lowerZoom: 'month',
    upperZoom: 'year',
    lowerFormat: 'YYYY-MM',
    upperFormat: 'YYYY',
    lowerWidth: 60,
  };

  const zoomYear: ZoomSetting = {
    baseZoom: 'year',
    lowerZoom: 'month',
    upperZoom: 'year',
    lowerFormat: 'MM',
    upperFormat: 'YYYY',
    lowerWidth: 24,
  };

  const zoomDay: ZoomSetting = {
    baseZoom: 'day',
    lowerZoom: 'day',
    upperZoom: 'month',
    lowerFormat: 'DD',
    upperFormat: 'YYYY-MM',
    lowerWidth: 20,
  };

  const zoomWeek: ZoomSetting = {
    baseZoom: 'week',
    lowerZoom: 'week',
    upperZoom: 'month',
    lowerFormat: 'W',
    upperFormat: 'YYYY-MM',
    lowerWidth: 48,
  };

  const zoomMap = {
    day: zoomDay,
    week: zoomWeek,
    month: zoomMonth,
    year: zoomYear,
  };

  return zoomMap[zoom];
}

export function getMinDate(...args: string[]) {
  const dates = args.filter((date) => !!date).map((date) => dayjs(date));
  return dayjs.min(dates)?.format('YYYY-MM-DD');
}

export function getMaxDate(...args: string[]) {
  const dates = args.filter((date) => !!date).map((date) => dayjs(date));
  return dayjs.max(dates)?.format('YYYY-MM-DD');
}
