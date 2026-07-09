<template>
  <div class="row justify-between items-center q-mb-lg">
    <UserInput
      v-model="searchValue"
      placeholder="Найти"
      class="search"
      search-input
      with-icon
    />
    <q-btn
      v-if="userStore.permissionsArray.includes('mining_inform_group_create')"
      unelevated
      no-caps
      color="accent"
      label="Создать группу"
      @click="emit('onOpenCreate')"
    />
  </div>
  <q-table
    :rows="filteredRows"
    :columns="columns"
    :hide-pagination="filteredRows.length < 5"
    :rows-per-page-options="[15, 30, 50, 100]"
    :loading="loading"
    row-key="id"
    class="q-my-md pp-projects-table"
    separator="cell"
    flat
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
                @select="handleMenuSelect"
              />
            </template>
            <template v-else-if="col.name === 'investment_project'">
              {{ props.row[col.name].name }}
            </template>
            <template v-else-if="col.name === 'formula'">
              <template v-if="props.row[col.name]">
                {{ makeNumbersArrFromFormula(props.row[col.name]) }}
              </template>

              <template v-else>{{ props.row[col.name] }}</template>
            </template>
            <template
              v-else-if="['created_by', 'updated_by'].includes(col.name)"
            >
              {{ props.row[col.name]?.full_name }}
            </template>
            <template v-else-if="col.name === 'object_id'">
              <p v-for="(item, index) in props.row[col.name]" :key="index">
                {{ index + 1 }}) {{ displayPpNameById(item) }}
              </p>
            </template>
            <template v-else>
              {{ props.row[col.name] }}
            </template>
          </q-td>
        </template>
      </q-tr>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { useStore } from 'src/stores/useStore';

import { getColumn, getColumnAction } from 'src/common/tablesHelper';

import { actions, MenuAction } from 'src/api/miningInformationGroups/models';
import { ppProductObject } from 'src/api/ppProductsObjects/models';
import { useDictStore } from 'stores/dictsStore';

const props = defineProps<{
  modelValue: ppProductObject[];
  loading: boolean;
}>();

const { userStore } = useStore();
const dictStore = useDictStore();
await dictStore.loadPpProductsDictionary();

const emit = defineEmits(['onMenuSelect', 'onOpenCreate']);

const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
    disable: () =>
      !userStore.permissionsArray.includes('mining_inform_group_edit'),
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
    disable: () =>
      !userStore.permissionsArray.includes('mining_inform_group_delete'),
  },
];

const columns = [
  getColumnAction('action'),
  getColumn('object_id', {
    label: 'Идентификатор объекта на ПП',
  }),
  getColumn('investment_project', {
    label: 'Инвест проект',
    sortable: true,
    field: (row) => row.investment_project?.id ?? '',
  }),
  // getColumn('investment_project', {
  //   label: 'Инвест проект',
  //   sortable: true,
  // }),
  getColumn('object_name', { label: 'Название продукта' }),
  getColumn('formula', { label: 'Формула' }),
  getColumn('precision', { label: 'Разрядность' }),
  getColumn('created_by', { label: 'Создано пользователем' }),
  getColumn('updated_by', { label: 'Отредактировано пользователем' }),
];

const searchValue = ref<string>('');
const rows = computed(() => props.modelValue);

const displayPpNameById = (id: number) =>
  dictStore.ppProductObjectDict.find((i) => +i.id === +id)?.name ?? '';

// на вход - 88+22 - на выходе название_в_соответствии_с_id+название_в_соответствии_с_id
// скобки
const makeNumbersArrFromFormula = (formula: string) => {
  let mutatedFormula = formula;
  const formulaSigns = ['+', '-', '*', '/'];
  const formulaDelimiters = ['(', ')'];
  formulaDelimiters.forEach((i) => {
    mutatedFormula = mutatedFormula.replaceAll(i, '');
  });

  formulaSigns.forEach((i) => {
    mutatedFormula = mutatedFormula.replaceAll(i, '###');
  });

  const idsFromFormula = mutatedFormula.split('###');

  idsFromFormula.forEach((id) => {
    formula = formula.replaceAll(id, displayPpNameById(+id));
  });

  return formula;
};

const filterBySearch = (item: ppProductObject) =>
  item.investment_project.name
    .toLowerCase()
    .includes(searchValue.value.toLowerCase());

const filteredRows = computed<ppProductObject[]>(() =>
  [...rows.value]?.filter(filterBySearch),
);

const handleMenuSelect = (action: MenuAction, row: ppProductObject): void => {
  if (!actions[action]) {
    return;
  }

  emit('onMenuSelect', action, row);
};
</script>

<style scoped>
.search {
  background-color: #f1f3f6;
  color: #6c869e;
}

.pp-projects-table {
  td:nth-child(2),
  td:nth-child(3) {
    width: 200px;
    min-width: 200px;
    max-width: 200px;
  }
}
</style>
