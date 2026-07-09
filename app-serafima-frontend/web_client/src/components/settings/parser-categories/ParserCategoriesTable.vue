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
      unelevated
      no-caps
      color="accent"
      label="Создать категорию"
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
    class="q-my-md"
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

import { getColumn, getColumnAction } from 'src/common/tablesHelper';

import {
  actions,
  ParserCategory,
  MenuAction,
} from 'src/api/parserCategories/models';

const props = defineProps<{
  modelValue: ParserCategory[];
  loading: boolean;
}>();

const emit = defineEmits(['onMenuSelect', 'onOpenCreate']);

const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
  },
];

const columns = [
  getColumnAction('action'),
  getColumn('id', { label: 'ID' }),
  getColumn('category_name', { label: 'Название' }),
];

const searchValue = ref<string>('');
const rows = computed(() => props.modelValue);

const filterBySearch = (item: ParserCategory) =>
  item.category_name.toLowerCase().includes(searchValue.value.toLowerCase());

const filteredRows = computed<ParserCategory[]>(() =>
  [...rows.value]?.filter(filterBySearch),
);

const handleMenuSelect = (action: MenuAction, row: ParserCategory): void => {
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
</style>
