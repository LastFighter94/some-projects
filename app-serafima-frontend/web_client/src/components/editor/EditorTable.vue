<template>
  <q-table
    ref="refTable"
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 10 }"
    class="app-table editor-table"
    color="accent"
    separator="vertical"
    flat
    dense
    bordered
    v-bind="$attrs"
  >
    <template #body-cell-actions="props">
      <q-td :props="props" @click.stop>
        <q-icon
          name="drag_indicator"
          class="drag-handle q-mr-xs"
          style="padding: 0px 2px"
          color="secondary"
          size="20px"
        ></q-icon>

        <q-btn
          dense
          flat
          size="xs"
          class="q-mr-xs q-pa-xs"
          color="tertiary"
          :icon="getVisibilityIcon(props.row)"
          @click="toggleVisibility(props.row)"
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
      </q-td>
    </template>
    <template #body-cell="props">
      <q-td :props="props">
        <template v-if="props.col.type == 'select'">
          {{ getLabel(props) }}
        </template>
        <template v-else>
          {{ props.row[props.col.name] }}
        </template>
        <q-popup-edit
          v-model="props.row[props.col.name]"
          cover
          buttons
          v-slot="scope"
        >
          <q-select
            v-if="props.col.type == 'select'"
            v-model="scope.value"
            dense
            outlined
            autofocus
            color="accent"
            emit-value
            map-options
            :options="props.col.options"
            @keyup.enter="scope.set"
          />
          <q-input
            v-else
            v-model="scope.value"
            dense
            outlined
            autofocus
            color="accent"
            @keyup.enter="scope.set"
          />
        </q-popup-edit>
      </q-td>
    </template>

    <template #no-data="{ message }">
      <TableNoData :message="message" />
    </template>
    <template v-slot:top>
      <span class="text-h7 text-secondary">{{ title }}</span>
      <q-space />
      <slot name="header-actions">
        <q-btn
          v-if="newRow"
          dense
          flat
          color="accent"
          icon="add"
          label="Добавить"
          size="12px"
          @click="onAddBtnClick"
        />
      </slot>
    </template>
  </q-table>

  <q-dialog v-model="isConfirmDialogOpen" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <q-icon name="warning" color="orange" size="lg" />
        <span class="q-ml-md">
          Вы уверены, что хотите удалить этот элемент?
        </span>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          flat
          label="Отмена"
          color="primary"
          @click="resolveConfirmation(false)"
        />
        <q-btn
          flat
          label="Удалить"
          color="negative"
          @click="resolveConfirmation(true)"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { QColumns } from 'src/common/tablesHelper';
import { deepClone } from 'src/common/deepClone';
import { QTdProps } from 'quasar';
import Sortable from 'sortablejs';

const emit = defineEmits([
  'add',
  'delete',
  'moveUp',
  'moveDown',
  'update:model-value',
]);

const props = defineProps<{
  modelValue: object[];
  newRow?: object | (() => object);
  columns: QColumns;
  title: string;
}>();

const rows = computed({
  get: () => props.modelValue,
  set: (value: object) => emit('update:model-value', value),
});

const refTable = ref();

const isConfirmDialogOpen = ref(false);
const confirmationPromise = ref();

async function showConfirmation() {
  isConfirmDialogOpen.value = true;

  return new Promise((resolve) => {
    confirmationPromise.value = resolve;
  });
}

function resolveConfirmation(result: boolean) {
  confirmationPromise.value(result);
  isConfirmDialogOpen.value = false;
}

function getLabel(cell: QTdProps['props']) {
  const option = cell.col.options.find(
    (o: { value: unknown; label: string }) =>
      o.value === cell.row[cell.col.name],
  );
  return option?.label || option?.value || cell.row[cell.col.name];
}

function deleteRow(row: object, index: number) {
  const arr = [...rows.value];
  if (index > -1) {
    arr.splice(index, 1);
  }

  rows.value = arr;
}

async function handleDelete(row: object, index: number) {
  const confirmed = await showConfirmation();
  if (confirmed) {
    deleteRow(row, index);
    emit('delete', row);
  }
}

function onAddBtnClick() {
  if (!props.newRow) return;

  const newItem =
    typeof props.newRow === 'function' ? props.newRow() : props.newRow;

  rows.value.push(deepClone(newItem));
  emit('add');
}

function getVisibilityIcon(row: { visible: boolean }) {
  return row.visible === false ? 'visibility_off' : 'visibility';
}

function toggleVisibility(row: { visible: boolean }) {
  const currentVisible = row.visible !== false;
  row.visible = !currentVisible;
}

function onDragEnd(event: Sortable.SortableEvent) {
  const { oldIndex, newIndex } = event;

  if (typeof oldIndex !== 'number' || typeof newIndex !== 'number') {
    return;
  }

  const arr = [...rows.value];

  const movedItem = arr.splice(oldIndex, 1)[0];
  arr.splice(newIndex, 0, movedItem);

  rows.value = arr;
}

onMounted(() => {
  const tbody = refTable.value?.$el.querySelector('tbody');
  Sortable.create(tbody, {
    handle: '.drag-handle',
    animation: 150,
    onEnd: onDragEnd,
  });
});
</script>

<style lang="scss">
.editor-table {
  tbody tr:nth-child(odd) {
    background-color: #eaeef166;
  }
  .selected {
    background-color: rgba($tertiary, 0.01) !important;
    .q-td {
      font-weight: 600;
    }
  }
  .drag-handle {
    cursor: grab;
  }
}
</style>
