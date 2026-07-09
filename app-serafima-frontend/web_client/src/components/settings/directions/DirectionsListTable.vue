<template>
  <q-table
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 50, sortBy: 'id' }"
    row-key="id"
    class="app-table custom-directions-table"
    separator="cell"
    flat
    dense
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
import { Directions } from 'src/api/directions/models';
import {
  getColumn,
  getColumnAction,
  // getColumnDate,
} from 'src/common/tablesHelper';
import { computed } from 'vue';
// import { useStore } from 'src/stores/useStore';

const emit = defineEmits(['delete', 'edit']);

const props = defineProps<{
  rows: Directions[];
  search: string;
}>();

// const { userStore } = useStore();

const rows = computed(() =>
  props.rows.filter(
    (item) =>
      !props.search ||
      item.title?.toLowerCase().includes(props.search.toLowerCase()),
  ),
);

const actionOptions: Array<{
  icon?: string;
  label?: string;
  action: string;
  color?: string;
}> = [];
// if (userStore.permissionsArray.includes('handler_update')) {
actionOptions.push({
  label: 'Редактировать',
  action: 'edit',
  icon: 'edit',
});
// }
// if (userStore.permissionsArray.includes('handler_delete')) {
actionOptions.push({
  label: 'Удалить',
  action: 'delete',
  icon: 'delete_outline',
  color: 'negative',
});
// }

const actionsColumn = actionOptions.length ? [getColumnAction('action')] : [];

const columns = computed(() => [
  ...actionsColumn,
  getColumn('id', {
    label: '№',
    style: 'width: 40px',
    sortable: true,
    align: 'right',
  }),
  getColumn('title', { label: 'Направление' }),
  getColumn('is_archived', { label: 'Архивное' }),
  getColumn('created_by', {
    label: 'Создал',
    field: (row) => row.created_by?.full_name,
  }),
  getColumn('updated_by', {
    label: 'Обновил',
    field: (row) => row.updated_by?.full_name,
  }),
]);

function onMenuSelect(action: 'edit' | 'delete', row: Directions): void {
  emit(action, row);
}
</script>

<style lang="scss">
.custom-directions-table {
  max-height: 100%;
  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
  }
  thead tr:first-child th {
    height: 40px;
  }
  td:first-child {
    padding-left: 6px !important;
    padding-right: 6px !important;
  }
}
</style>
