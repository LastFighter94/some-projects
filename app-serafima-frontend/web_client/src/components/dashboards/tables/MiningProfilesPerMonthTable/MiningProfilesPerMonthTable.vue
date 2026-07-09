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
import { BarValueOperations } from 'src/api/dashboard/models';

const props = defineProps<{
  data: BarValueOperations[];
  date: string;
}>();

const tableData = computed(() =>
  props.data?.filter(
    (el) =>
      el.report_date.includes(props.date) &&
      dayjs(el.report_date).isBefore(dayjs(), 'day'),
  ),
);

const rows = computed(() =>
  [...tableData.value].sort((a, b) => (a.report_date > b.report_date ? -1 : 1)),
);

const columns = [
  getColumnDate('report_date', {
    label: 'Дата',
    style: 'width: 110px;',
  }),
  getColumnInt('plan_uvs', { label: 'План УВС', style: 'width: 100px' }),
  getColumnInt('fact_uvs', { label: 'Факт УВС', style: 'width: 100px' }),
  getColumnInt('delta_uvs', { label: 'Отклонение УВС', style: 'width: 100px' }),
  getColumn('network_comment', { label: 'Мероприятия' }),
];
</script>

<style lang="scss">
.custom-dashboard-chart-table {
  th {
    font-weight: 700;
  }
  tbody tr:nth-child(even) {
    background-color: #ffffff;
  }
  tbody tr:nth-child(odd) {
    background-color: #f4f6f9;
  }
}
</style>
