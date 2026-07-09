<template>
  <DashboardEditorBuilderTable
    v-model="rows"
    v-model:selected="selected"
    :columns="columns"
    class="custom-dashboard-tab-table"
    title="Табы"
    selected-column="label"
    row-key="uid"
    @click="(row) => emit('showTab', row)"
  >
    <!-- TOP -->
    <template v-slot:header-actions>
      <template v-if="!selected.length">
        <q-btn
          dense
          flat
          color="accent"
          icon="add"
          label="Добавить"
          size="12px"
          @click="onAddBtnClick"
        />
      </template>
      <template v-else-if="selected.length">
        <q-btn
          dense
          flat
          size="xs"
          class="q-mx-xs q-pa-xs"
          color="tertiary"
          icon="visibility"
          @click="changeHiddenAllSelected(false)"
        >
          <q-tooltip>Показать все выделенные</q-tooltip>
        </q-btn>
        <q-btn
          dense
          flat
          size="xs"
          class="q-mx-xs q-pa-xs"
          color="tertiary"
          icon="visibility_off"
          @click="changeHiddenAllSelected(true)"
        >
          <q-tooltip>Скрыть все выделенные</q-tooltip>
        </q-btn>
        <q-btn
          dense
          unelevated
          size="xs"
          class="q-ml-sm q-mr-xs"
          color="negative"
          icon="remove"
          @click="handleDeleteAllSelected"
        >
          <q-tooltip>Удалить все выделенные</q-tooltip>
        </q-btn>
      </template>
    </template>

    <!-- BODY -->
    <template v-slot:[`body-cell-property`]="{ props }">
      <q-td :props="props" class="">
        <DashboardEditorRowPermissions
          v-model:permission="props.row.permission"
          placeholder="Ограничить права доступа"
        />
      </q-td>
    </template>

    <template v-slot:row-actions="{ props }">
      <q-btn
        dense
        flat
        size="xs"
        class="q-mx-xs q-pa-xs"
        color="tertiary"
        :icon="props.row.hidden ? 'visibility_off' : 'visibility'"
        @click="props.row.hidden = !props.row.hidden"
      />
      <q-btn
        dense
        unelevated
        size="xs"
        class="q-ml-sm q-mr-xs"
        color="negative"
        icon="remove"
        @click="handleDelete(props.row, props.rowIndex)"
      />
    </template>
  </DashboardEditorBuilderTable>

  <ConfirmModalDialog
    :show="isConfirmDialogOpen"
    label-confirm="Удалить"
    label-cancel="Отмена"
    type="danger"
    title="Вы уверены, что хотите удалить этот элемент(ы)?"
    @confirm="resolveConfirmDialog(true)"
    @close="closeConfirmDialog"
  />
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { createColumns } from 'src/components/editor/editorHelper';
import { nanoid } from 'nanoid';
import { DashboardSchema, DashboardTab } from 'src/modules/dashboard/types';
import { useConfirmModalDialog } from 'src/components/common/dialog/useConfirmModalDialog';

const emit = defineEmits(['update:model-value', 'update:selected', 'showTab']);

const props = defineProps<{
  modelValue: DashboardSchema;
}>();

const {
  isConfirmDialogOpen,
  closeConfirmDialog,
  showConfirmDialog,
  resolveConfirmDialog,
} = useConfirmModalDialog();

const selected = ref<Array<unknown>>([]);

const rows = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:model-value', value),
});

const optionsView = [
  { label: '', value: '' },
  { label: '2 колонки', value: 'two-column' },
  { label: '1 колонка', value: 'one-column' },
  { label: 'full-height', value: 'full-height' },
];

const columns = computed(() =>
  createColumns({
    actions: { type: 'actions' },
    label: { label: 'Заголовок', editable: true, classes: 'td-link' },
    view: {
      label: 'Вид',
      style: { width: '100px' },
      type: 'select',
      options: optionsView,
    },
    uid: { label: 'ID', style: { width: '100px' } },
    property: { label: '', style: { width: '60px' } },
  }),
);

function onAddBtnClick() {
  const arr = [...rows.value];
  const item: DashboardTab = {
    uid: `tab-${nanoid(4)}`,
    label: 'Новый таб',
    type: 'tab',
    view: '',
    children: [],

    hidden: false,
    permission: '',
  };
  arr.push(item);

  rows.value = arr;
}

function deleteRow(row: object, index: number) {
  const arr = [...rows.value];
  if (index > -1) {
    arr.splice(index, 1);
  }

  rows.value = arr;
}

async function handleDelete(row: object, index: number) {
  const confirmed = await showConfirmDialog();
  if (confirmed) {
    deleteRow(row, index);
  }
}

async function handleDeleteAllSelected() {
  const confirmed = await showConfirmDialog();
  if (confirmed) {
    const arr = rows.value.filter(
      (row: unknown) => !selected.value?.includes(row),
    );
    rows.value = arr;
    selected.value = [];
  }
}

function changeHiddenAllSelected(newValue: boolean) {
  selected.value.forEach((row) => {
    (row as DashboardTab).hidden = newValue;
  });
}

function onSelected() {
  emit('update:selected', selected.value);
}

watch(selected, onSelected);
</script>

<style lang="scss">
.custom-dashboard-tab-table {
  max-height: 100%;
  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
    height: 40px;
  }
  th:first-child,
  td:first-child {
    padding-left: 8px !important;
    padding-right: 8px !important;
  }
}
</style>
