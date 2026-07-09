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
    <template #body="props">
      <q-tr :props="props">
        <template v-for="col in props.cols" :key="col.name">
          <q-td :props="props" @click.stop>
            <template v-if="col.name === 'action'">
              <q-btn
                dense
                no-caps
                flat
                class="q-px-xs"
                color="accent"
                label="Ответы"
                @click="emit('answer', props.row)"
              />
            </template>
            <template v-else-if="col.name === 'is_urgent'">
              <q-icon
                v-if="props.row.is_urgent"
                name="check"
                color="positive"
                size="18px"
              />
            </template>
            <template v-else-if="col.name === 'file_name'">
              <q-btn
                v-if="props.row.file_name"
                :label="props.row.file_name"
                :href="props.row.fileUrl"
                flat
                dense
                no-caps
                name="check"
                color="tertiary"
                size="12px"
                target="_blank"
              />
            </template>
            <template v-else-if="col.name === 'recipient_str'">
              <p
                v-for="i_recipient in props.row[col.name]"
                :key="i_recipient.id"
              >
                {{ i_recipient }}
              </p>
            </template>
            <template
              v-else-if="['created_at', 'updated_at'].includes(col.name)"
            >
              {{ formatDateString(props.row[col.name]) }}
            </template>
            <template v-else>
              {{ props.row[col.name] }}
            </template>
          </q-td>
        </template>
      </q-tr>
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
import { UserMessages } from 'src/api/user/models';
import { formatDateString } from 'src/common/formatDate';

const emit = defineEmits(['answer']);

const props = defineProps<{
  dataRaw: UserMessages[];
}>();

const rows = computed(() =>
  props.dataRaw.map((item: UserMessages) => ({
    ...item,
    recipient: item.recipient.join(', '),
    fileUrl: `${window.location.origin}/api${item.file_path}`,
  })),
);

// const rowsTest = [
//   {
//     id: 1,
//     recipient: ['1rgergt', '2ert', '3'],
//     title: 'string',
//     message: 'string',
//     created_by: 'string',
//     created_at: 'string',
//     updated_at: 'string',
//     file_name: 'string',
//     file_path: 'string',
//     is_urgent: 'boolean',
//     assignments_count: 'number',
//     created_bi_fio: 'string',
//   },
//   {
//     id: 2,
//     recipient: ['1', '2', '3'],
//     title: 'string',
//     message: 'string',
//     created_by: 'string',
//     created_at: 'string',
//     updated_at: 'string',
//     file_name: 'string',
//     file_path: 'string',
//     is_urgent: 'boolean',
//     assignments_count: 'number',
//     created_bi_fio: 'stri32432ng',
//   },
// ];

const columns = [
  getColumn('created_by_str', { label: 'Отправитель' }),
  getColumn('recipient_str', { label: 'Получатели' }),
  getColumn('title', { label: 'Заголовок' }),
  getColumn('message', { label: 'Текст сообщения' }),
  getColumn('file_name', { label: 'Приложения', align: 'center' }),
  getColumn('is_urgent', { label: 'Срочное', align: 'center' }),
  getColumnDate('created_at', { label: 'Создано', style: 'width: 100px' }),
  getColumnDate('updated_at', { label: 'Обновлено', style: 'width: 100px' }),
  getColumnAction('action'),
];
</script>

<style scoped lang="scss"></style>
