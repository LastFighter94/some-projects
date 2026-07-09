<template>
  <catalogTemplatePage
    v-model:search="filter.search"
    v-model:page-size="filter.size"
    :title="$t('page.i13n-schedules.title')"
    table-row-key="regionId"
    :table-columns="tableColumns"
    :filter="filter"
    :route-path="getRoutePath"
    :load-table="loadTable"
    :delete-rows="deleteRows"
  />
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { CancelToken } from 'axios';
import { catalogTemplatePage } from '@/pages/catalog/shared/template-page';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { ScheduleDto, ScheduleResponseDto } from '@/api/generated/locale';
import { CREATE_MODE, RouterNames } from '@/router/model';

const filter = reactive({
  size: UiTablePaginations.forty,
  search: undefined,
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.i13n-schedules.id'), field: 'scheduleId' },
  { label: translate('page.i13n-schedules.name'), field: 'name' },
  { label: translate('page.i13n-schedules.workTime'), field: 'formattedSchedule' },
  { label: translate('page.i13n-schedules.storesCount'), field: 'storehouses', renderField: (row: ScheduleResponseDto) => row.storehouses?.length },
];

async function loadTable(activePage: number, cancelToken: CancelToken) {
  return api.locale.schedule.getAllSchedules({
    page: activePage,
    size: filter.size,
  }, {
    cancelToken,
  });
}

async function deleteRows(rows: ScheduleDto[] | ScheduleDto) {
  const isArray = Array.isArray(rows);

  const ids = isArray ? rows.map((item) => item.scheduleId) : [rows.scheduleId];

  // @ts-ignore
  return api.locale.schedule.deleteSchedule(ids);
}

function getRoutePath(row?: ScheduleDto) {
  return {
    name: RouterNames.i13nSchedulesItem,
    params: {
      id: row ? String(row.scheduleId) : CREATE_MODE,
    },
  };
}
</script>

<style scoped>

</style>
