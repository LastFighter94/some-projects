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
      :pagination="{ rowsPerPage: 0 }"
    >
      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import { getColumn } from 'src/common/tablesHelper';
import { formatNumber } from 'src/common/formatNumber';

import { FactorAnalysis } from 'src/api/factorAnalysis/models';

defineProps<{
  rows: FactorAnalysis[];
}>();

const columns = [
  getColumn('metric', {
    label: 'Группа',
    style: 'width: 30%; white-space: pre-wrap;',
  }),
  getColumn('comment_calc', {
    label: 'Пояснения',
    style: 'width: 60%; white-space: pre-wrap;',
  }),
  getColumn('calculation_result', {
    label: 'Объем',
    style: 'width: 10%; white-space: pre-wrap;',
    format: (value) => {
      const result = value || 0;

      return String(formatNumber(result, 2, 0));
    },
  }),
];
</script>
