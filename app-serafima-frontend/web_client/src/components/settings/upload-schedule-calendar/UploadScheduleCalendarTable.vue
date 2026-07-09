<template>
  <q-table
    :rows="rows"
    :filter="search"
    :columns="columns"
    :hide-pagination="rows.length < 5"
    :rows-per-page-options="[15, 30, 50, 100]"
    :loading="loading"
    row-key="object_id"
    class="q-my-md"
    separator="cell"
    flat
    bordered
    @row-click="onRowClick"
  >
    <template #body-cell-action="props">
      <q-td :props="props" @click.stop>
        <MoreMenu
          :items="actionOptions"
          :payload="props.row"
          @select="onMenuSelect"
        >
        </MoreMenu>
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
// import { computed } from 'vue';
import { ScheduleTableItem } from 'src/components/settings/upload-schedule-calendar/models';

import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';

defineProps<{
  rows: ScheduleTableItem[];
  loading: boolean;
  search?: string;
}>();

const emit = defineEmits(['select']);

const actionOptions = [
  {
    label: 'Просмотр',
    action: 'open',
    icon: 'launch',
    color: 'tertiary',
  },
];

const columns = [
  getColumnAction('action'),
  getColumn('object_type', { label: 'Тип' }),
  getColumn('object_name', { label: 'Название' }),
  // getColumn('fullname', { label: 'Полное название' }),
  getColumnDate('date', { label: 'Дата загрузки', style: 'width: 100px' }),
];

function onRowClick(evt: Event, row: ScheduleTableItem): void {
  emit('select', row);
}

function onMenuSelect(action: string, row: ScheduleTableItem): void {
  if (action === 'open') {
    emit('select', row);
  }
}
</script>

<style scoped lang="scss"></style>
