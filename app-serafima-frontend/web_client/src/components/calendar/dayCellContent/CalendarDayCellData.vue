<template>
  <div
    v-for="(item, index) in computedItems"
    :key="`${item.type}-${item.id}-${index}`"
    class="calendar__data text-weight-bold"
    :class="getItemClass(item)"
  >
    <CalendarDayCellSpaceData :stringInfo="getString(item)" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CalendarDay, StringInfo } from 'components/calendar/models';
import {
  isCamundaCalendarFactData,
  isCamundaCalendarPlanData,
  isDfCalendarFactData,
  isDfCalendarPlanData,
  Item,
} from 'components/calendar/helpers/typeChecker';
import {
  colorStatusValues,
  ResponsibleUserCalendarData,
} from 'src/api/calendar/models';

const props = defineProps<{
  day: CalendarDay;
  showMoreNumber: number;
  expanded: boolean;
}>();

const respUsersStr = (
  respUsersArr: ResponsibleUserCalendarData[] | null,
): string => {
  if (respUsersArr) return respUsersArr.map((i) => i.name).join(', ');
  return '';
};

const getString = (item: Item): StringInfo => {
  if (isDfCalendarFactData(item)) {
    return {
      cellStr: item.name || 'Факт',
      tooltipStr:
        `${item.name} ${item.monitoring} <br/> Источники: ${item.source_department} <br/> ФИО: ${respUsersStr(item.responsible_users)} <br/> Дата загрузки: ${item.row_df_data.df_created ?? '-'}` ||
        'Факт',
    };
  }
  if (isDfCalendarPlanData(item)) {
    return {
      cellStr: item.description || 'План',
      tooltipStr:
        `${item.description} <br/> Источники: ${item.source_department} <br/> ФИО: ${respUsersStr(item.responsible_users)} <br/> Дата загрузки: -` ||
        'План',
    };
  }

  if (isCamundaCalendarFactData(item)) {
    return {
      cellStr: item.file_name || 'Факт',
      tooltipStr:
        item?.plan_document?.description && item.file_name
          ? `Документ: ${item?.plan_document?.description} <br/> Файл: ${item.file_name} <br/> ФИО: ${respUsersStr(item.plan_responsible_users)} <br/> Дата загрузки: ${item.file_creation_date ?? '-'}`
          : `Файл: ${item.file_name} <br/> ФИО: ${respUsersStr(item.plan_responsible_users)} <br/> Дата загрузки: ${item.file_creation_date ?? '-'}`,
    };
  }
  if (isCamundaCalendarPlanData(item)) {
    return {
      cellStr: item.file_name || 'План',
      tooltipStr:
        item.description && item.file_name
          ? `Документ: ${item.description} <br/> Файл: ${item.file_name} <br/> ФИО: ${respUsersStr(item.responsible_users)} <br/> Дата загрузки: -`
          : 'План',
    };
  }
  return { cellStr: '', tooltipStr: '' }; // Default case if no match
};
const filteredData = computed(() => {
  const dfFactCalendarData = props.day.df_catalogs ?? [];
  const dfPlanCalendarData = props.day.df_plan_catalogs ?? [];

  const camundaFactCalendarData = props.day.camunda_reports ?? [];
  const camundaPlanCalendarData = props.day.plan_reports ?? [];

  // Combine all data sources into a single array for processing
  const allData = [
    ...dfFactCalendarData,
    ...dfPlanCalendarData,
    ...camundaFactCalendarData,
    ...camundaPlanCalendarData,
  ];

  const processItems = (colorStatus: string): Item[] =>
    allData
      .filter((i) => i.color_status === colorStatus)
      .map((item) => ({ ...item, type: colorStatus }));

  return [
    // Completed items (only for fact status)
    // !!! вывод - плановые completed вообще не выводим
    ...dfFactCalendarData
      .filter((i) => i.color_status === colorStatusValues.completed)
      .map((item) => ({ ...item, type: colorStatusValues.completed })),
    ...camundaFactCalendarData
      .filter((i) => i.color_status === colorStatusValues.completed)
      .map((item) => ({
        ...item,
        type: colorStatusValues.completed,
      })),

    // Late items
    ...processItems(colorStatusValues.late),

    // Uncompleted items
    ...processItems(colorStatusValues.uncompleted),

    // Plan items (only for plan status)
    ...dfPlanCalendarData
      .filter((i) => i.color_status === colorStatusValues.plan)
      .map((item) => ({ ...item, type: colorStatusValues.plan })),
    ...camundaPlanCalendarData
      .filter((i) => i.color_status === colorStatusValues.plan)
      .map((item) => ({ ...item, type: colorStatusValues.plan })),
  ];
});

const computedItems = computed((): Item[] => {
  const items = props.expanded
    ? filteredData.value
    : filteredData.value.slice(0, props.showMoreNumber);

  return items
    .map((item) => ({ ...item, cellData: getString(item) }))
    .filter((item) => item.cellData.cellStr);
});

const getItemClass = (item: Item) => {
  const itemType = 'type' in item ? item.type : '';

  return {
    calendar_late: itemType && itemType.includes(colorStatusValues.late),
    calendar_uncompleted:
      itemType && itemType.includes(colorStatusValues.uncompleted),
    calendar_plan: itemType && itemType.includes(colorStatusValues.plan),
    calendar_completed:
      itemType && itemType.includes(colorStatusValues.completed),
  };
};
</script>
