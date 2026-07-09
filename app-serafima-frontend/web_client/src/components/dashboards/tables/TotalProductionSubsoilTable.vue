<template>
  <div class="overflow-auto" style="width: 100%; height: 400px">
    <q-table
      dense
      row-key="id"
      class="custom-dashboard-chart-table"
      separator="vertical"
      flat
      bordered
      table-header-class="text-weight-bold text-primary"
      card-class="text-primary text-weight-medium"
      hide-pagination
      :rows="rows"
      :columns="columns"
      :pagination="{ rowsPerPage: 32 }"
    >
      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import dayjs from 'dayjs';
import {
  getColumn,
  getColumnDate,
  getColumnInt,
} from 'src/common/tablesHelper';
import { TotalProductionNewData } from 'src/api/dashboard/models';

const props = defineProps<{
  data: TotalProductionNewData[];
  date: string;
}>();

const tableData = computed(() =>
  props.data?.filter(
    (el) =>
      el.report_date.includes(props.date) &&
      dayjs(el.report_date).isBefore(dayjs(), 'day'),
  ),
);

const rows = computed(
  () =>
    [...tableData.value].sort((a, b) =>
      a.report_date > b.report_date ? -1 : 1,
    ),
  // .map((el) => ({ ...el, delta: el.fact - el.plan })),
);

const columns = [
  getColumnDate('report_date', {
    label: 'Дата',
    style: 'width: 110px;',
  }),
  getColumnInt('plan', { label: 'План', style: 'width: 100px' }),
  getColumnInt('fact', { label: 'Факт', style: 'width: 100px' }),
  getColumnInt('deviation', { label: 'Отклонение', style: 'width: 100px' }),
  getColumn('comment', { label: 'Мероприятия' }),
];
</script>

<style lang="scss">
.custom-dashboard-chart-table {
  height: 100%;
  th {
    font-weight: 700;
  }
  tbody tr:nth-child(even) {
    background-color: #ffffff;
  }
  tbody tr:nth-child(odd) {
    background-color: #f4f6f9;
  }
  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
  }
}
</style>
