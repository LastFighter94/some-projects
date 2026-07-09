import { ISchedule, IDaySchedule } from '@/entities/stores/model';

export const days = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

const currentDay = days[new Date().getDay()];

export function getFormattedHours() {
  const hours =
    new Date().getHours() < 10
      ? `0${new Date().getHours()}`
      : new Date().getHours();
  const minutes =
    new Date().getMinutes() < 10
      ? `0${new Date().getMinutes()}`
      : new Date().getMinutes();
  const seconds =
    new Date().getSeconds() < 10
      ? `0${new Date().getSeconds()}`
      : new Date().getSeconds();

  return `${hours}:${minutes}:${seconds}`;
}

export function isOpen(schedule: ISchedule) {
  const currentHour = getFormattedHours();

  const workFrom = (schedule?.[currentDay as keyof ISchedule] as IDaySchedule)
    ?.workFrom;
  const workTo = (schedule?.[currentDay as keyof ISchedule] as IDaySchedule)
    ?.workTo;

  const isOpen = currentHour > workFrom && currentHour < workTo;

  return schedule?.is24Hour || isOpen;
}
