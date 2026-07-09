import dayjs, { ConfigType } from 'dayjs';
import 'dayjs/locale/ru';
import { getActiveLang } from '@/utils/i18n.ts';
import { FormSelectOption } from '@/components/form/select/model';

type manipulationFn = (d: dayjs.Dayjs) => dayjs.Dayjs

/**
 * Форматирует дату в нужный формат
 * @param {ConfigType} date
 * @param {string} formatStr = DD.MM.YYYY
 * @param manipulation
 */
// eslint-disable-next-line default-param-last
export function formatDate(date: ConfigType, formatStr: string = 'DD.MM.YYYY', manipulation?: manipulationFn): string {
  if (!date) {
    return '';
  }

  dayjs.locale(getActiveLang());

  let dateObject = dayjs(date);

  if (manipulation) {
    dateObject = manipulation(dateObject);
  }

  return dateObject.format(formatStr);
}

export enum Days {
  monday = 'Понедельник',
  tuesday = 'Вторник',
  wednesday = 'Среда',
  thursday = 'Четверг',
  friday = 'Пятница',
  saturday = 'Суббота',
  sunday = 'Воскресенье',
}

export function getWorkTimeOptions() {
  const workHours = 24;

  const hours: FormSelectOption[] = [];

  // eslint-disable-next-line no-plusplus
  for (let i = 0; i <= workHours; i++) {
    const formattedHour = i <= 9 ? `0${i}` : i;

    hours.push({
      label: `${formattedHour}:00`,
      value: `${formattedHour}:00`,
    });

    if (i !== workHours) {
      hours.push({
        label: `${formattedHour}:30`,
        value: `${formattedHour}:30`,
      });
    }
  }

  return hours;
}
