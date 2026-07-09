<template>
  <q-table
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 10 }"
    row-key="id"
    class="app-table q-my-md"
    separator="cell"
    flat
    bordered
  >
    <template #body-cell-action="props">
      <q-td :props="props" @click.stop>
        <q-btn
          dense
          no-caps
          flat
          class="q-px-xs"
          color="accent"
          label="Ответить"
          @click="emit('createReason', props.row)"
        />
      </q-td>
    </template>
    <template #body-cell-is_urgent="props">
      <q-td :props="props" @click.stop>
        <q-icon
          v-if="props.row.is_urgent"
          name="check"
          color="positive"
          size="18px"
        />
      </q-td>
    </template>
    <template #no-data="{ message }">
      <TableNoData :message="message" />
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  getColumn,
  getColumnDate,
  getColumnAction,
} from 'src/common/tablesHelper';
import { Deviation } from 'src/api/user/models';

const emit = defineEmits(['createReason']);

const props = defineProps<{
  dataRaw: Deviation[];
}>();

const rows = computed(() =>
  props.dataRaw.map((item: Deviation) => ({
    ...item,
  })),
);

const columns = [
  getColumn('operation_id', { label: 'Номер операции' }),
  getColumn('operation_topic', { label: 'Объект' }),
  getColumn('reason', { label: 'Причина отклонения' }),
  getColumn('reason_category_id', { label: 'Категория отклонения' }),
  getColumn('root_reason', { label: 'Корневая причина' }),
  getColumnDate('created_at', { label: 'Создано', style: 'width: 100px' }),
  getColumnAction('action'),
];
</script>

<style scoped lang="scss"></style>
