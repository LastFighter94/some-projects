import dayjs from 'dayjs';
// import { GanttBarObject } from '@infectoone/vue-ganttastic';
// import { getMinDate, getMaxDate } from 'src/components/ganttCore/ganttHandler';
import { GanttItemWithCompare } from './model';

// function getBar(
//   item: GanttItemWithCompare,
//   type:
//     | 'plan'
//     | 'fact'
//     | 'virtual'
//     | 'delay-start'
//     | 'delay-finish'
//     | 'lead-start',
// ): GanttBarObject {
//   const dataMap = {
//     plan: {
//       started: item.started_plan,
//       finished: item.finished_plan,
//       label: '',
//       style: {
//         background: '#209372',
//       },
//       class: 'bar-plan',
//     },
//     fact: {
//       started: item.compare_started_fact,
//       finished: item.compare_finished_fact,
//       label: '',
//       style: {
//         background:
//           'repeating-linear-gradient(-45deg,#209372,#209372 10px,#369E80 10px,#369E80 20px)',
//       },
//       class: 'bar-fact',
//     },
//     'delay-start': {
//       started: item.started_plan,
//       finished: item.compare_started_fact,
//       label: '',
//       style: {
//         color: 'black',
//         'background-color': 'transparent',
//         border: '2px solid #ef615a99',
//         background:
//           'repeating-linear-gradient(-45deg,#209372,#209372 10px,#737f68 10px,#737f68 20px)',
//       },
//       class: 'bar-delay',
//     },
//     'delay-finish': {
//       started: item.finished_plan,
//       finished: item.compare_finished_fact,
//       label: '',
//       style: {
//         color: 'black',
//         'background-color': 'transparent',
//         border: '2px solid #ef615a99',
//         background:
//           'repeating-linear-gradient(-45deg,#209372,#209372 10px,#737f68 10px,#737f68 20px)',
//       },
//       class: 'bar-delay',
//     },
//     'lead-start': {
//       started: item.compare_started_fact,
//       finished: item.started_plan,
//       label: '',
//       style: {
//         color: 'black',
//         'background-color': 'transparent',
//         border: '2px solid #f7d987',
//         background:
//           'repeating-linear-gradient(-45deg,#209372,#209372 10px,#9eae4f 10px,#9eae4f 20px)',
//       },
//       class: 'bar-delay',
//     },
//     virtual: {
//       started: getMinDate(item.started_plan, item.compare_started_fact),
//       finished: getMaxDate(item.finished_plan, item.compare_finished_fact),
//       label: item.operation_name,
//       style: {
//         'background-color': 'transparent',
//       },
//       class: 'bar-virtual',
//     },
//   } as const;

//   const data = dataMap[type];

//   // Нужно ли рисовать ромб
//   let milestoneClass = item.is_control_milestone
//     ? 'bar-control-milestone'
//     : item.is_key_milestone
//       ? 'bar-key-milestone'
//       : '';

//   if (
//     (item.finished_fact && type !== 'fact') ||
//     (!item.finished_fact && type !== 'plan')
//   ) {
//     milestoneClass = '';
//   }

//   const classes = `${data.class} ${milestoneClass}`;

//   return {
//     started: dayjs(data.started).format('YYYY-MM-DD'),
//     finished: dayjs(data.finished).format('YYYY-MM-DD'),
//     id: item.id,
//     ganttBarConfig: {
//       id: `bar-${type}-${item.id}`,
//       label: data.label,
//       immobile: true,
//       style: {
//         color: 'white',
//         'font-weight': 500,
//         ...data.style,
//       },
//       class: classes,
//     },
//   };
// }

export function isHaveStartLead(item: GanttItemWithCompare): boolean {
  return (
    !!item.compare_started_fact &&
    dayjs(item.started_plan).isAfter(item.compare_started_fact)
  );
}
export function isHaveLead(item: GanttItemWithCompare): boolean {
  return isHaveStartLead(item) || false;
}

export function isHaveStartDelay(item: GanttItemWithCompare): boolean {
  return (
    !!item.compare_started_fact &&
    dayjs(item.started_plan).isBefore(item.compare_started_fact)
  );
}
export function isHaveFinishDelay(item: GanttItemWithCompare): boolean {
  return (
    !!item.compare_finished_fact &&
    dayjs(item.finished_plan).isBefore(item.compare_finished_fact)
  );
}

export function isHaveDelay(item: GanttItemWithCompare): boolean {
  return isHaveFinishDelay(item) || isHaveStartDelay(item);
}

// export function getBars(item: GanttItemWithCompare): GanttBarObject[] {
//   const result = [getBar(item, 'plan')];
//   if (item.compare_started_fact && item.compare_finished_fact) {
//     const fact = getBar(item, 'fact');
//     result.push(fact);
//   }

//   if (isHaveStartDelay(item)) {
//     const delay = getBar(item, 'delay-start');
//     result.push(delay);
//   }

//   if (isHaveFinishDelay(item) && !isHaveStartDelay(item)) {
//     const delay = getBar(item, 'delay-finish');
//     result.push(delay);
//   }

//   const virtual = getBar(item, 'virtual');
//   result.push(virtual);

//   return result;
// }
// export function getBarsWithLead(item: GanttItemWithCompare): GanttBarObject[] {
//   const result = [getBar(item, 'plan')];
//   if (item.compare_started_fact && item.compare_finished_fact) {
//     const fact = getBar(item, 'fact');
//     result.push(fact);
//   }

//   if (isHaveStartDelay(item)) {
//     const delay = getBar(item, 'delay-start');
//     result.push(delay);
//   }

//   if (isHaveFinishDelay(item) && !isHaveStartDelay(item)) {
//     const delay = getBar(item, 'delay-finish');
//     result.push(delay);
//   }

// if (isHaveLead(item)) {
//   const lead = getBar(item, 'lead-start');
//   result.push(lead);
// }

//   const virtual = getBar(item, 'virtual');
//   result.push(virtual);

//   return result;
// }

export function filterByDelay(
  items: GanttItemWithCompare[],
  showLead: boolean,
): GanttItemWithCompare[] {
  const maxLevel = items.reduce((acc, item) => {
    acc = acc < item.level ? item.level : acc;
    return acc;
  }, 2);

  const result: Array<GanttItemWithCompare> = [];

  for (let i = maxLevel; i > 2; i--) {
    const levelItems = items.filter((item) => item.level === i);
    const parentIDs = result.map((item) => item.parent_id);
    levelItems.forEach((item) => {
      const lead = showLead && isHaveLead(item);
      if (lead || isHaveDelay(item) || parentIDs.includes(item.id)) {
        result.push(item);
      }
    });
  }

  items
    .filter((item) => item.level <= 2)
    .forEach((item) => {
      result.push(item);
    });

  return result;
}
