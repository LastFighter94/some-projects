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
      :rows="props.data"
      :columns="props.columns"
      :pagination="{ rowsPerPage: 32 }"
    >
      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import { QColumn } from 'src/common/tablesHelper';
import { ClusterTableData } from 'src/api/cluster/models';

const props = defineProps<{
  data: ClusterTableData[];
  columns: QColumn[];
}>();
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
