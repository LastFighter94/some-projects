<template>
  <q-table
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 50, sortBy: 'id' }"
    row-key="id"
    class="app-table custom-problemQuestions-table"
    separator="cell"
    flat
    dense
    bordered
  >
    <template #body="props">
      <q-tr :props="props">
        <template v-for="col in props.cols" :key="col.name">
          <q-td :props="props" @click.stop>
            <template v-if="col.name === 'action'">
              <MoreMenu
                :items="actionOptions"
                :payload="props.row"
                @select="onMenuSelect"
              />
            </template>
            <template v-else-if="col.name === 'direction'">
              {{ props.row[col.name]?.title ?? '' }}
            </template>
            <template v-else>
              {{ props.row[col.name] }}
            </template>
          </q-td>
        </template>
      </q-tr>
    </template>

    <!-- этот вариант почему-то не отображает некоторые из полей -->
    <!--    <template #body-cell-action="props">-->
    <!--      <q-td :props="props" @click.stop>-->
    <!--        <MoreMenu-->
    <!--          :items="actionOptions"-->
    <!--          :payload="props.row"-->
    <!--          @select="onMenuSelect"-->
    <!--        >-->
    <!--        </MoreMenu>-->
    <!--      </q-td>-->
    <!--    </template>-->
    <template #no-data="{ message }">
      <TableNoData :message="message" />
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { ProblemQuestion } from 'src/api/problemQuestions/models';
import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';
import { computed } from 'vue';
import { useStore } from 'src/stores/useStore';

const emit = defineEmits(['delete', 'edit']);

const props = defineProps<{
  rows: ProblemQuestion[];
}>();

const { userStore } = useStore();

const rows = computed(() =>
  props.rows?.map((el, idx) => ({ ...el, index: idx + 1 })),
);

const actionOptions: Array<{
  icon?: string;
  label?: string;
  action: string;
  color?: string;
}> = [];
if (userStore.permissionsArray.includes('handler_update')) {
  actionOptions.push({
    label: 'Редактировать',
    action: 'edit',
    icon: 'edit',
  });
}
if (userStore.permissionsArray.includes('handler_delete')) {
  actionOptions.push({
    label: 'Удалить',
    action: 'delete',
    icon: 'delete_outline',
    color: 'negative',
  });
}

const actionsColumn = actionOptions.length ? [getColumnAction('action')] : [];

const columns = computed(() => [
  ...actionsColumn,
  // getColumn('id', {
  //   label: '№',
  //   style: 'width: 40px',
  //   sortable: true,
  //   align: 'right',
  // }),
  getColumn('index', {
    label: '№',
    field: 'index',
    align: 'right',
    style: 'width: 40px',
  }),
  getColumn('problem', { label: 'Проблемные вопросы' }),
  getColumn('reason', { label: 'Причины невыполнения' }),
  getColumn('consequence', { label: 'Следствие' }),
  getColumn('guilty', { label: 'Виновный' }),
  getColumn('measures_of_influence', { label: 'Меры воздействия' }),
  getColumn('compensation_events', { label: 'Компенсирующие мероприятия' }),
  getColumn('responsible', { label: 'Ответственный за мероприятия' }),

  // к варианту, который почему-то не отображает некоторую часть полей
  // getColumn('direction', {
  //   label: 'Направление',
  //   field: (row) => row.direction?.title ?? '',
  // }),
  getColumn('direction', {
    label: 'Направление',
  }),

  getColumnDate('deadline', { label: 'Срок', style: 'width: 100px' }),
  getColumnDate('comment_deadline', {
    label: 'Комментарий к сроку',
    style: 'width: 100px',
  }),
]);

function onMenuSelect(action: 'edit' | 'delete', row: ProblemQuestion): void {
  emit(action, row);
}
</script>

<style lang="scss">
.custom-problemQuestions-table {
  max-height: 100%;
  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
    height: 40px;
  }
  td:first-child {
    padding-left: 6px !important;
    padding-right: 6px !important;
  }
}
</style>
