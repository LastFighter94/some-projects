import {
  IDaySchedule,
  ISchedule,
  IScheduleWithoutMeta,
  scheduledDays,
  Weekday,
} from '@/entities/stores/model';
import { IPharmacyInfoSchedule } from '@/entities/checkout';

const getWorkingDays = (
  schedule: ISchedule,
): Record<Weekday, (typeof schedule)[Weekday]> => {
  const daysOfWeek: Weekday[] = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];

  return daysOfWeek.reduce(
    (acc, day) => {
      if (schedule[day]?.isWorkingDay) {
        acc[day] = schedule[day];
      }
      return acc;
    },
    {} as Record<Weekday, (typeof schedule)[Weekday]>,
  );
};

export function formatCombinedSchedule(
  scheduleData: ISchedule | IPharmacyInfoSchedule,
) {
  if (!scheduleData) return [];

  if ('is24Hour' in scheduleData && scheduleData.is24Hour) {
    return ['Круглосуточно'];
  }

  const schedule: IScheduleWithoutMeta = getWorkingDays(
    scheduleData as ISchedule,
  );
  const formattedSchedule: string[] = [];
  let currentDays: string[] = [];
  let currentWorkHours = '';

  scheduledDays.forEach((day) => {
    const { key, name } = day;
    const daySchedule = schedule[key] as IDaySchedule;

    if (daySchedule && daySchedule.isWorkingDay) {
      const workHours = `${daySchedule.workFrom.slice(0, 5)} до ${daySchedule.workTo.slice(0, 5)}`;

      if (currentDays.length === 0) {
        currentDays.push(name);
        currentWorkHours = workHours;
      } else if (currentWorkHours === workHours) {
        currentDays.push(name);
      } else {
        formattedSchedule.push(
          `${currentDays.length > 1 ? `${currentDays[0]}-${currentDays[currentDays.length - 1]}` : currentDays[0]} с ${currentWorkHours}`,
        );
        currentDays = [name];
        currentWorkHours = workHours;
      }
    } else if (currentDays.length > 0) {
      formattedSchedule.push(
        `${currentDays.length > 1 ? `${currentDays[0]}-${currentDays[currentDays.length - 1]}` : currentDays[0]} с ${currentWorkHours}`,
      );
      currentDays = [];
      currentWorkHours = '';
    }
  });

  if (currentDays.length > 0) {
    formattedSchedule.push(
      `${currentDays.length > 1 ? `${currentDays[0]}-${currentDays[currentDays.length - 1]}` : currentDays[0]} с ${currentWorkHours}`,
    );
  }

  return formattedSchedule;
}
