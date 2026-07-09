<template>
  <q-dialog v-model:model-value="isShow" class="history-dialog" persistent>
    <q-card class="history-dialog__card">
      <div class="q-pa-md">
        <q-card-section class="q-py-none">
          <div class="text-h5">История действий с пользователем:</div>
        </q-card-section>
        <q-card-section>
          <q-table
            v-if="props.assignment_history.length > 0"
            :rows="rows"
            :columns="columns"
            :pagination="{ rowsPerPage: 0 }"
            row-key="key"
            class="app-table"
            separator="cell"
            flat
            bordered
          >
            <template> </template>
          </q-table>
          <template v-else>
            С этим пользователем не было никаких действий!
          </template>
        </q-card-section>
      </div>
      <div class="row justify-end q-px-md q-py-sm history-dialog__footer">
        <q-btn v-close-popup label="Закрыть" color="secondary" />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { getColumn, getColumnDate } from 'src/common/tablesHelper';

import { HistoryEvent } from 'src/api/responsibleUsers/models';

const TYPE_TRANSLATION_MAP = {
  project: 'Проект',
  user: 'Пользователь',
  role: 'Роль',
};

const columns = [
  getColumn('comment', {
    label: 'Действие',
    sortable: true,
  }),
  getColumn('action_type', {
    label: 'Тип',
    sortable: true,
  }),
  getColumnDate(
    'created_at',
    {
      label: 'Дата',
      sortable: true,
    },
    'DD.MM.YYYY, hh:mm',
  ),
];

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: boolean;
  assignment_history: HistoryEvent[];
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

const rows = computed(() =>
  props.assignment_history.map((item) => {
    const { action_type: actionType } = item;

    return {
      ...item,
      action_type: TYPE_TRANSLATION_MAP[actionType] || actionType,
      key: JSON.stringify(item),
    };
  }),
);
</script>

<style scoped lang="scss">
.history-dialog__card {
  min-width: 768px;
}

.history-dialog__footer {
  position: sticky;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: $bg;
  border-top: 1px solid $stroke;
}
</style>
