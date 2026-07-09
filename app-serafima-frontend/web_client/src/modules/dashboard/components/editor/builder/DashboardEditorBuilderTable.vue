<template>
  <q-table
    ref="refTable"
    v-model:selected="selectedValue"
    v-model:pagination="pagination"
    :rows="viewedRows"
    :columns="columns"
    :hide-bottom="true"
    :row-key="rowKey"
    selection="multiple"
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
          class="drag-handle"
          style="padding: 0px 2px"
          color="secondary"
          size="20px"
        ></q-icon>

        <slot name="row-actions" :props="props"></slot>
      </q-td>
    </template>

    <template #body-cell="props">
      <slot :name="`body-cell-${props.col.name}`" :props="props">
        <q-td
          :props="props"
          class="editor-table-cell cursor-pointer"
          @click="onClickRow(props)"
        >
          <template v-if="props.col.type == 'select'">
            {{ getLabel(props) }}
          </template>
          <s
            v-else-if="
              props.row.hidden === true && props.col.name === selectedColumn
            "
          >
            {{ props.row[props.col.name] }}
          </s>
          <template v-else>
            {{ props.row[props.col.name] }}
          </template>
          <q-btn
            label=""
            icon="edit"
            flat
            dense
            size="xs"
            color="tertiary"
            class="edit-btn absolute-right"
            @click.stop
          >
            <q-popup-edit
              v-model="props.row[props.col.name]"
              cover
              buttons
              v-slot="scope"
            >
              <slot :name="`edit-${props.col.name}`" :scope="scope">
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
              </slot>
            </q-popup-edit>
          </q-btn>
        </q-td>
      </slot>
    </template>

    <template v-slot:top>
      <span class="text-h7 text-secondary">{{ title }}</span>
      <q-space />
      <slot name="header-actions"></slot>
    </template>

    <template #no-data="{ message }">
      <div class="full-width flex justify-between items-center">
        <span class="flex">
          <TableNoData :message="message" />
        </span>
      </div>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { QColumns } from 'src/common/tablesHelper';
import { QTdProps } from 'quasar';
import Sortable from 'sortablejs';

const emit = defineEmits([
  'delete',
  'click',
  'update:model-value',
  'update:selected',
]);

const props = defineProps<{
  modelValue: unknown[];
  columns: QColumns;
  title: string;
  selected?: Array<unknown>;
  selectedColumn?: string;
  rowKey?: string;
}>();

const refTable = ref();
const pagination = ref({ rowsPerPage: 0, page: 1 });

const rows = computed({
  get: () => props.modelValue,
  set: (value: object) => emit('update:model-value', value),
});

const selectedValue = computed({
  get: () => props.selected ?? [],
  set: (value: unknown[]) => emit('update:selected', value),
});

const viewedRows = computed(() => rows.value as readonly unknown[]);

function getLabel(cell: QTdProps['props']) {
  const option = cell.col.options.find(
    (o: { value: unknown; label: string }) =>
      o.value === cell.row[cell.col.name],
  );
  return option?.label || option?.value || cell.row[cell.col.name];
}

function onClickRow(propsRow: {
  row: { [key: string]: unknown };
  col: QColumns[number];
}) {
  const { row, col } = propsRow;
  if (col.name === props.selectedColumn && props.rowKey) {
    emit('click', row);
  }
}

function onDragEnd(event: Sortable.SortableEvent) {
  const { oldIndex, newIndex } = event;

  const firstTableIndex =
    (pagination.value.page - 1) * pagination.value.rowsPerPage;

  if (
    typeof oldIndex !== 'number' ||
    typeof newIndex !== 'number' ||
    typeof firstTableIndex !== 'number'
  ) {
    return;
  }

  const arr = [...rows.value];

  const oldIndexFixed = firstTableIndex + oldIndex;
  const newIndexFixed = firstTableIndex + newIndex;

  const movedItem = arr.splice(oldIndexFixed, 1)[0];
  arr.splice(newIndexFixed, 0, movedItem);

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

  tbody tr.iframe.one {
    background-color: #cfe29f6d;
  }

  tbody tr.iframe.many {
    background-color: #e2c99f6d;
  }

  tbody tr.iframe.no-one {
    color: rgba($tertiary, 0.5);
  }

  tbody td {
    max-width: 500px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .drag-handle {
    cursor: grab;
  }

  .editor-table-cell {
    padding-right: 24px !important;
    user-select: none;

    .edit-btn {
      opacity: 0.05;
      width: 28px;
    }

    &:hover .edit-btn {
      opacity: 1;
    }
  }

  .td-link {
    color: $secondary;
    font-weight: 500;
    text-decoration: underline rgba($secondary, 0.3);

    transition: all 0.3ms;

    s {
      font-weight: 400;
      color: rgba($secondary, 0.5);
    }

    &:hover {
      color: $accent;
      text-decoration: underline rgba($accent, 0.9);
    }
  }
}
</style>
