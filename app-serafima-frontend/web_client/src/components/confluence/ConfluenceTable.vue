<template>
  <div class="flex">
    <q-table
      :rows="rows"
      :columns="columns"
      row-key="id"
      hide-pagination
      class="app-table"
      separator="cell"
      flat
      bordered
    />
  </div>
  <!-- <div class="q-pa-md full-width">
    <pre>
      {{ rows }}
    </pre>
  </div> -->
</template>

<script setup lang="ts">
import { type QTableProps } from 'quasar';

defineProps<{
  rows: Array<{
    id: number;
    task: string;
    responsible: string;
    deadline: string;
    status: string;
  }>;
}>();

const columns: QTableProps['columns'] = [
  {
    name: 'id',
    required: true,
    label: '№',
    align: 'left',
    field: 'id',
    sortable: false,
  },
  {
    name: 'task',
    required: true,
    label: 'Задача',
    align: 'left',
    field: 'task',
    sortable: false,
    style: 'max-width: 700px; white-space: pre-wrap;',
  },
  {
    name: 'responsible',
    required: true,
    label: 'Ответственный',
    align: 'left',
    field: 'responsible',
    sortable: false,
    style: '',
  },
  {
    name: 'deadline',
    required: true,
    label: 'Срок',
    align: 'left',
    field: 'deadline',
    sortable: false,
    style: '',
  },
  {
    name: 'status',
    required: true,
    label: 'Статус',
    align: 'left',
    field: 'status',
    sortable: false,
    style: '',
  },
];
</script>
