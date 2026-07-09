import { translate } from '@/utils/i18n';

export enum EditModalAddScheduleEvents {
  updateVisible = 'update:visible',
  updateScheduleId = 'update:scheduleId',
  saved = 'saved'
}

export enum AddScheduleModes {
  NEW = 'NEW',
  SELECT = 'SELECT'
}

export const AddScheduleDays = {
  monday: translate('page.i13n-stores.schedule.monday'),
  tuesday: translate('page.i13n-stores.schedule.tuesday'),
  wednesday: translate('page.i13n-stores.schedule.wednesday'),
  thursday: translate('page.i13n-stores.schedule.thursday'),
  friday: translate('page.i13n-stores.schedule.friday'),
  saturday: translate('page.i13n-stores.schedule.saturday'),
  sunday: translate('page.i13n-stores.schedule.sunday'),
};
