import type { ISchedule, IStore } from '@/entities/stores/model/server-model';
import { type IMetro } from '~/entities/dictionaries/model/server-model';

export type ILocalStore = Omit<IStore, 'storeInfo'> &
  IStore['storeInfo'] & { scheduleText?: string } & { metro?: IMetro[] };

export type Weekday =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export const scheduledDays: Array<{
  key: keyof IScheduleWithoutMeta;
  name: string;
}> = [
  { name: 'ПН', key: 'monday' },
  { name: 'ВТ', key: 'tuesday' },
  { name: 'СР', key: 'wednesday' },
  { name: 'ЧТ', key: 'thursday' },
  { name: 'ПТ', key: 'friday' },
  { name: 'СБ', key: 'saturday' },
  { name: 'ВС', key: 'sunday' },
];

export type IScheduleWithoutMeta = Omit<
  ISchedule,
  'scheduleId' | 'name' | 'is24Hour'
>;
