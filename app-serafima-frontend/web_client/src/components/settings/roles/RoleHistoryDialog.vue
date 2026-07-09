<template>
  <q-dialog
    :model-value="props.modelValue"
    @update:modelValue="updateVisibility"
  >
    <q-card class="width-full">
      <q-card-section>
        <div class="text-h6">История изменений:</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <q-table
          :rows="props.selectedRoleHistorySteps"
          :columns="columns"
          :loading="loading"
          row-key="id"
          class="roles-history-table q-my-md"
          separator="cell"
          flat
          bordered
          :hide-pagination="props.selectedRoleHistorySteps.length < 5"
          :rows-per-page-options="[15, 30, 50, 100]"
        >
          <template #body="props">
            <q-tr :props="props">
              <template v-for="col in props.cols" :key="col.name">
                <q-td :props="props" @click.stop>
                  {{ props.row[col.name] }}</q-td
                >
              </template>
            </q-tr>
          </template>
          <template #no-data="{ message }">
            <TableNoData :message="message" />
          </template>
        </q-table>
      </q-card-section>

      <q-card-actions :align="'right'" style="padding: 16px">
        <q-btn label="Закрыть" color="secondary" v-close-popup />
      </q-card-actions>
      <q-inner-loading :showing="loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { RoleHistoryStep } from 'src/api/roles/models';
import { getColumn } from 'src/common/tablesHelper';
//
const props = defineProps<{
  modelValue: boolean;
  loading: boolean;
  selectedRoleHistorySteps: RoleHistoryStep[];
}>();

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const columns = [
  getColumn('id', {
    label: 'Id',
  }),
  getColumn('action', { label: 'Действие' }),
  getColumn('creation_date', { label: 'Дата действия' }),
];
</script>

<style scoped lang="scss">
.roles-history-table {
  tbody tr:nth-child(odd) {
    background-color: $ternary;
  }
  thead tr th {
    font-size: 13px;
    font-weight: 600;
    color: $primary;
  }
}
</style>
