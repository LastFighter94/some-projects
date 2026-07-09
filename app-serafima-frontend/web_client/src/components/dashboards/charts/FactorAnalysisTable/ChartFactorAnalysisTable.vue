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
import { FactorAnalysisGasProduction } from 'src/api/factorAnalysis/models';

defineProps<{
  rows: FactorAnalysisGasProduction[];
}>();

const columns = [
  getColumn('category', {
    label: 'Наименование',
    style: 'width: 200px;',
  }),
  // getColumnInt('value', { label: 'Значение', style: 'width: 100px' }),
  getColumn('comment', { label: 'Комментарий' }),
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
