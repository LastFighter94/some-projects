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

import { useStore } from 'src/stores/useStore';

import { getColumn, getColumnAction } from 'src/common/tablesHelper';

import {
  actions,
  MiningInformationGroup,
  MenuAction,
} from 'src/api/miningInformationGroups/models';

const props = defineProps<{
  modelValue: MiningInformationGroup[];
  loading: boolean;
}>();

const { userStore } = useStore();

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
  getColumn('id', { label: 'ID' }),
  getColumn('title', { label: 'Название' }),
];

const searchValue = ref<string>('');
const rows = computed(() => props.modelValue);

const filterBySearch = (item: MiningInformationGroup) =>
  item.title.toLowerCase().includes(searchValue.value.toLowerCase());

const filteredRows = computed<MiningInformationGroup[]>(() =>
  [...rows.value]?.filter(filterBySearch),
);

const handleMenuSelect = (
  action: MenuAction,
  row: MiningInformationGroup,
): void => {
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
