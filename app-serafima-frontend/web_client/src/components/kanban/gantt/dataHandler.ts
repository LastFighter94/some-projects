import dayjs from 'dayjs';
import { GanttItem } from 'src/api/models';
import { DateRange } from 'src/components/ganttCore/model';

const dateTimeFormat = 'YYYY-MM-DD';

export function getRange(ganttItems: GanttItem[]): DateRange {
  if (ganttItems.length === 0) {
    throw new Error('The array is empty');
  }

  const { earliest, latest }: DateRange = ganttItems.reduce(
    (acc, item) => {
      // берем по кустовой площадке, она обычно 2-ого уровня
      if (item.level <= 1) {
        return acc;
      }

      const startedPlanDate = dayjs(item.started_plan);
      const finishedPlanDate = dayjs(item.finished_plan);

      return {
        earliest: startedPlanDate.isBefore(acc.earliest)
          ? item.started_plan
          : acc.earliest,
        latest: finishedPlanDate.isAfter(acc.latest)
          ? item.finished_plan
          : acc.latest,
      } as DateRange;
    },
    {
      earliest: dayjs('2111-01-01').format(dateTimeFormat),
      latest: dayjs('1990-01-01').format(dateTimeFormat),
    } as DateRange,
  );

  return {
    earliest: dayjs(earliest).format(dateTimeFormat),
    latest: dayjs(latest).format(dateTimeFormat),
  };
}
