<template>
  <q-table
    :selected="selected"
    :rows="permissions"
    :columns="columns"
    :hide-pagination="true"
    :rows-per-page-options="[0]"
    :loading="loading"
    separator="cell"
    no-data-label="Разрешения отсутствуют"
    selection="multiple"
    flat
    bordered
    @update:selected="handleUpdateSelected"
  >
    <template #body-cell-is_active="{ value }">
      <q-td :align="'right'">
        <q-chip
          v-if="value === true"
          color="green"
          text-color="white"
          label="Активно"
          icon="check_circle"
        />
        <q-chip
          v-else
          icon="highlight_off"
          color="red"
          text-color="white"
          label="Не активно"
        />
      </q-td>
    </template>
    <template #body-cell-action="{ row }">
      <q-td>
        <div class="row no-wrap justify-end q-gutter-sm">
          <q-btn
            :label="row.is_active === true ? 'Отключить' : 'Включить'"
            color="primary"
            flat
            @click="() => handleToggleActive(row.id)"
          />
          <q-btn
            flat
            label="Удалить"
            color="tertiary"
            @click="() => handleRemove(row.id)"
          />
        </div>
      </q-td>
    </template>
    <template #no-data="{ message }">
      <TableNoData :message="message" />
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { Permission } from 'src/api/permissions/models';

defineProps<{
  permissions: Permission[];
  loading: boolean;
  selected: Permission[];
}>();

const columns = [
  {
    name: 'id',
    field: 'id',
    label: 'id',
  },
  {
    name: 'name',
    field: 'name',
    label: 'Название',
  },
  {
    name: 'is_active',
    field: 'is_active',
    label: 'Статус',
  },
  {
    name: 'action',
    field: 'action',
    label: '',
  },
];

const emit = defineEmits(['onToggleActive', 'onRemove', 'update:selected']);

const handleToggleActive = (id: number) => {
  emit('onToggleActive', id);
};

const handleRemove = (id: number) => {
  emit('onRemove', id);
};

const handleUpdateSelected = (value: readonly Permission[]) => {
  emit('update:selected', value);
};
</script>
