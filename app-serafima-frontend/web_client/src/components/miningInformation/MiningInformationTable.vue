<template>
  <q-table
    :rows="realRowsComputed"
    :pagination="{ rowsPerPage: 20, sortBy: 'id' }"
    :columns="columns"
    :loading="loading"
    row-key="id"
    separator="cell"
    flat
    bordered
    class="sticky-thead mining-information-table"
    :style="shouldBeExpandedFullHeight && 'max-height: 100%'"
  >
    <template #header="props">
      <q-tr :props="props">
        <q-th
          v-for="col in props.cols"
          :key="col.name"
          :props="props"
          :class="{
            hidden: ['group_title', 'groupTitle'].includes(col.name),
          }"
        >
          {{ col.label }}
        </q-th>
      </q-tr>
    </template>

    <template #body="props">
      <q-tr v-if="checkGroupTitleKey(props.cols)">
        <q-td :colspan="props.cols.length">{{ props.row['groupTitle'] }}</q-td>
      </q-tr>

      <q-tr :props="props" v-else>
        <q-td
          v-for="col in props.cols"
          :key="col.name"
          :props="props"
          :class="{
            hidden: ['group_title', 'groupTitle'].includes(col.name),
          }"
        >
          <template v-if="col.name === 'action'">
            <MoreMenu
              :items="actionOptions"
              :payload="props.row"
              @select="onMenuSelect"
            />
          </template>

          <template v-if="col.name === 'id'">
            <!-- из Set сделали массив и нашли индекс group_title -->
            {{
              props.rowIndex -
              Array.from(seenGroups).indexOf(props.row['group_title'])
            }}
          </template>

          <template v-else>
            {{ props.row[col.name] }}
          </template>
        </q-td>
      </q-tr>
    </template>

    <template #no-data="{ message }">
      <TableNoData :message="message" />
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { MiningInformation } from 'src/api/miningInformation/models';
import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';
import { computed, ref, watchEffect, nextTick } from 'vue';

import { useStore } from 'src/stores/useStore';

const emit = defineEmits(['delete', 'edit']);

const props = defineProps<{
  rows: MiningInformation[];
  loading: boolean;
}>();

export interface MiningInformationGrouped extends MiningInformation {
  groupTitle?: string;
}

const rowsWithGroupTitleRow = ref<MiningInformationGrouped[]>([]);
const shouldBeExpandedFullHeight = ref<boolean>(false);

// eslint-disable-next-line
const checkGroupTitleKey = (arg: any[]) => {
  // eslint-disable-next-line
  return arg.find((i) => i.name === 'groupTitle').value;
};

let seenGroups = new Set();

// Use watchEffect to reactively populate rowsWithGroupTitleRow
watchEffect(async () => {
  seenGroups = new Set();
  rowsWithGroupTitleRow.value = []; // Clear previous values

  props.rows.forEach((item) => {
    if (!seenGroups.has(item.group_title)) {
      rowsWithGroupTitleRow.value.push({
        ...item,
        groupTitle: item.group_title,
      });
      rowsWithGroupTitleRow.value.push(item);
      seenGroups.add(item.group_title);
    } else {
      rowsWithGroupTitleRow.value.push(item);
    }
  });

  await nextTick();
  const miningInformationTable: HTMLElement =
    document.querySelector('.mining-information-table') ??
    document.createElement('div');
  // более простое условие
  // return realRowsComputed.length > 5
  shouldBeExpandedFullHeight.value =
    window.innerHeight < miningInformationTable.offsetHeight;
});

const realRowsComputed = computed(() => rowsWithGroupTitleRow.value);

const { userStore } = useStore();

const actionOptions = [
  {
    label: 'Редактировать',
    action: 'edit',
    icon: 'edit',
    disable: () =>
      !userStore.permissionsArray.includes('mining_inform_data_edit'),
  },
  {
    label: 'Удалить',
    action: 'delete',
    icon: 'delete_outline',
    color: 'negative',
    disable: () =>
      !userStore.permissionsArray.includes('mining_inform_data_delete'),
  },
];

const columns = computed(() => [
  getColumnAction('action'),
  getColumn('group_title', { label: 'Группа' }),
  getColumn('groupTitle', { label: 'Группа' }),
  getColumn('id', {
    label: '№ п/п',
    style: 'width: 40px',
    sortable: true,
    align: 'right',
  }),
  getColumn('bonus_indicators', { label: 'Показатели премирования' }),
  getColumn('bonus_size', { label: 'Размер премии' }),
  getColumn('unit_ism', { label: 'ед.изм.' }),
  getColumn('bonus_percentage', { label: 'Процент премирования' }),
  getColumn('plan', { label: 'План' }),
  getColumn('fact', { label: 'Факт' }),
  getColumn('completion_percentage', { label: 'Выполнение, %' }),
  getColumn('responsible_user_1', { label: 'Ответственный' }),
  getColumn('reasons_not_execution', {
    label: 'Причины невыполнения',
  }),
  getColumn('punishment_id_user', {
    label: 'Применение дисциплинарного наказания, ФИО',
  }),
  getColumn('percentage_reduction', {
    label: 'Применение дисциплинарного наказания, % сниж. премии',
  }),
  getColumn('lessons_learned', { label: 'Извлеченные уроки' }),
  getColumn('events_lessons_learned', {
    label: 'Мероприятия по рез.извлеченных уроков',
  }),
  getColumn('responsible_user_2', { label: 'Ответственный' }),
  getColumnDate('validity_period_1', { label: 'Срок' }),
  getColumn('compensatory_measures', {
    label: 'Мероприятия направленные на компенсацию невыполнения показателя',
  }),
  getColumn('responsible_user_3', { label: 'Ответственный' }),
  getColumnDate('validity_period_2', { label: 'Срок' }),
  getColumn('note', { label: 'Примечание' }),
]);

const onMenuSelect = (
  action: 'edit' | 'delete',
  row: MiningInformation,
): void => {
  emit(action, row);
};
</script>

<style>
.mining-information-table {
  td:nth-child(13) {
    width: 600px;
    min-width: 600px;
    max-width: 600px;
  }
}
</style>
