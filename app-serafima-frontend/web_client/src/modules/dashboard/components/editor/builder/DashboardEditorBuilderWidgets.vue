<template>
  <DashboardEditorBuilderTable
    v-model="rows"
    v-model:selected="selected"
    :columns="columns"
    class="custom-dashboard-widget-table"
    title="Виджеты: "
    selected-column="label"
    row-key="uid"
    @click="(row) => emit('showWidget', row)"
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
        <div class="flex items-center no-wrap q-gutter-x-md">
          <div>
            <DashboardEditorRowInput
              v-model="props.row.uid"
              icon="tag"
              active-color="tertiary"
            />
          </div>
          <div>
            <DashboardEditorRowPermissions
              v-model:permission="props.row.permission"
              placeholder="Ограничить права доступа"
            />
          </div>
          <div>
            <DashboardEditorRowInput
              v-model="props.row.button"
              icon="link"
              placeholder="Добавить кнопку-ссылку"
            />
          </div>
          <div>
            <DashboardEditorRowInput
              v-model="props.row.uploadData"
              icon="file_upload"
              :options="optionsUpload"
              placeholder="Указать api загрузки данных"
            />
          </div>
        </div>
      </q-td>
    </template>

    <template v-slot:[`body-cell-content`]="{ props }">
      <q-td :props="props" class="">
        <div v-if="props.row.component in componentWithContent">
          <component
            :is="
              componentWithContent[
                props.row.component as keyof typeof componentWithContent
              ]
            "
            v-model="props.row.content"
          />
        </div>
        <div v-else></div>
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
import { DashboardWidget, DashboardTab } from 'src/modules/dashboard/types';
import { useConfirmModalDialog } from 'src/components/common/dialog/useConfirmModalDialog';
import { listUploadFunctions } from 'src/api/charts/api';
import { widgetOptions } from 'src/modules/dashboard/widgetList';

import componentWithContent from 'src/modules/dashboard/widgetEditableContentList';

const emit = defineEmits([
  'update:model-value',
  'update:selected',
  'showWidget',
]);

const props = defineProps<{
  modelValue: DashboardWidget[];
  tab: DashboardTab;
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

const options = [...widgetOptions];
const optionsUpload = Object.keys(listUploadFunctions).map((key) => ({
  label: key,
  value: key,
}));

const columns = computed(() =>
  createColumns({
    actions: { type: 'actions' },
    label: { label: 'Заголовок', editable: true, classes: 'td-link' },
    component: {
      label: 'Компонент',
      type: 'select',
      options,
      style: { maxWidth: '150px' },
    },
    content: { label: 'Данные', align: 'center', style: { maxWidth: '150px' } },
    property: { label: '', style: { width: '60px' } },
  }),
);

function onAddBtnClick() {
  const arr = [...rows.value];
  const item: DashboardWidget = {
    uid: `${props.tab.uid.replace('tab-', '') || 'widget'}-w-${nanoid(5)}`,
    label: `Новый виджет ${arr.length}`,
    type: 'widget',
    content: {},
    component: '',

    button: '',
    uploadData: '',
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
    (row as DashboardWidget).hidden = newValue;
  });
}

function onSelected() {
  emit('update:selected', selected.value);
}

watch(selected, onSelected);
</script>

<style lang="scss">
.custom-dashboard-widget-table {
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
