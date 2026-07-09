<template>
  <div class="row justify-between items-center q-mb-lg">
    <div class="row items-center">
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
        label="Создать роль"
        class="q-ml-md"
        @click="emit('onOpenCreate')"
      />
    </div>
    <q-btn
      unelevated
      no-caps
      :color="changeRoleButtonActive === true ? 'accent' : 'tertiary'"
      :disabled="changeRoleButtonActive === false"
      label="Применить"
      @click="emit('onOpenChangeDefaultRole')"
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
            <template v-else-if="col.name === 'is_default'">
              <div class="text-center">
                <q-checkbox
                  :model-value="props.row.id === defaultRoleId"
                  @update:model-value="() => handleChangeDefault(props.row.id)"
                />
              </div>
            </template>
            <template v-else>
              {{ col.value }}
            </template>
          </q-td>
        </template>
      </q-tr>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';

import { actions, UserRole, MenuAction } from 'src/api/roles/models';

const props = defineProps<{
  modelValue: UserRole[];
  loading: boolean;
  defaultRoleId: number | null;
  changeRoleButtonActive: boolean;
}>();

const emit = defineEmits([
  'onMenuSelect',
  'onOpenCreate',
  'update:defaultRoleId',
  'onOpenChangeDefaultRole',
]);

const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
  },
  {
    label: 'Копировать',
    action: actions.copy,
    icon: 'content_copy',
  },
  {
    label: 'Посмотреть историю',
    action: actions.getHistory,
    icon: 'work_history',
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
  getColumn('name', { label: 'Название' }),
  getColumn('description', { label: 'Описание' }),
  getColumn('is_default', { label: 'По умолчанию', style: 'width: 100px' }),
  getColumnDate('created_at', { label: 'Создана', style: 'width: 100px' }),
  getColumnDate('updated_at', { label: 'Обновлена', style: 'width: 100px' }),
];

const searchValue = ref<string>('');
const rows = computed(() => props.modelValue);

const filterBySearch = (item: UserRole) =>
  item.name.toLowerCase().includes(searchValue.value.toLowerCase());

const filteredRows = computed<UserRole[]>(() =>
  [...rows.value]?.filter(filterBySearch),
);

const handleMenuSelect = (action: MenuAction, row: UserRole): void => {
  if (!actions[action]) {
    return;
  }

  emit('onMenuSelect', action, row);
};

const handleChangeDefault = (id: number) => {
  emit('update:defaultRoleId', id);
};
</script>

<style scoped>
.search {
  background-color: #f1f3f6;
  color: #6c869e;
}
</style>
