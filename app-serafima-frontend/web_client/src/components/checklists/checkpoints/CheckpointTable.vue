<template>
  <q-table
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 10 }"
    row-key="id"
    class="app-table q-my-md text-primary text-weight-normal"
    separator="cell"
    flat
    bordered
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
</template>

<script setup lang="ts">
import { Checkpoint } from 'src/components/checklists/model';
import {
  getColumn,
  getColumnDate,
  getColumnAction,
} from 'src/common/tablesHelper';

const emit = defineEmits(['select', 'delete', 'edit']);

const props = defineProps<{
  rows: Array<Checkpoint>;
  readonly?: boolean;
}>();

const columns = [
  getColumnAction('action'),
  getColumn('id', { label: '№' }),
  getColumn('name', { label: 'Название' }),
  getColumn('description', { label: 'Описание' }),
  getColumnDate('created_at', { label: 'Создан' }),
  getColumnDate('updated_at', { label: 'Обновлен' }),
];

const actions = { edit: 'edit', delete: 'delete' } as const;
const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
    disable: () => props.readonly,
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
    disable: () => props.readonly,
  },
];

function onMenuSelect(action: string, row: Checkpoint): void {
  if (action === actions.delete) {
    emit('delete', row);
  }
  if (action === actions.edit) {
    emit('edit', row);
  }
}
</script>

<style scoped lang="scss"></style>
