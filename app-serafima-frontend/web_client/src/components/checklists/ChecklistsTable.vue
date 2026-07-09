<template>
  <div class="">
    <q-table
      :rows="rows"
      :columns="columns"
      :pagination="{ rowsPerPage: 10 }"
      row-key="id"
      class="app-table q-my-md"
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
      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  getColumn,
  getColumnDate,
  getColumnAction,
} from 'src/common/tablesHelper';
import { Checklist } from './model';

const emit = defineEmits(['select', 'activate', 'edit']);

const props = defineProps<{
  checklists: Checklist[];
}>();

const rows = computed(() => props.checklists);

const columns = [
  getColumnAction('action'),
  getColumn('stateName', { label: 'Состояние', style: 'width: 110px' }),
  getColumn('gate', { label: 'Гейт', sortable: true, style: 'width: 100px' }),
  getColumn('name', { label: 'Название' }),
  getColumn('description', { label: 'Описание' }),
  getColumnDate('created_at', { label: 'Создан', style: 'width: 100px' }),
  getColumnDate('updated_at', { label: 'Обновлен', style: 'width: 100px' }),
];

const actions = { activate: 'activate', edit: 'edit', open: 'open' } as const;
const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
    disable: (data?: Checklist) => data?.state === 'active',
    hidden: (data?: Checklist) => data?.state !== 'draft',
  },
  {
    label: 'Открыть',
    action: actions.open,
    icon: 'launch',
    hidden: (data?: Checklist) => data?.state === 'draft',
  },
  {
    label: 'Активировать',
    action: actions.activate,
    icon: 'toggle_on',
    disable: (data?: Checklist) => data?.state === 'active',
  },
];

function onRowClick(evt: Event, row: Checklist): void {
  emit('select', row);
}

function onMenuSelect(action: string, row: Checklist): void {
  if (action === actions.activate) {
    emit('activate', row);
  }
  if (action === actions.open) {
    emit('select', row);
  }
  if (action === actions.edit) {
    emit('edit', row);
  }
}
</script>

<style scoped lang="scss"></style>
