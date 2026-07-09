<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!error">
      <q-table
        class="custom-decisions-table"
        row-key="id"
        separator="cell"
        flat
        bordered
        :rows="filteredRows"
        :columns="columns"
        :hide-pagination="filteredRows.length < 5"
        :pagination="{ rowsPerPage: 50 }"
      >
        <template #body="props">
          <q-tr :props="props">
            <q-td v-for="col in props.cols" :key="col.name">
              <template v-if="col.name === 'operation_name'">
                {{ props.row[col.name] }}
              </template>

              <template v-if="col.name === 'end_plan_dt'">
                {{ dayjs(props.row[col.name]).format('YYYY-MM-DD') }}
              </template>

              <template v-if="col.name === 'operation_status'">
                <span v-if="props.row[col.name] !== 'NaN'">{{
                  props.row[col.name]
                }}</span>
              </template>
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </template>
    <ErrorData v-if="error" :error="error" />
  </div>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <HeaderWithBack
      title="Серафима"
      subtitle="(Карта принятия решений)"
      :haveBack="false"
    >
      <template #actions> Actions </template>
    </HeaderWithBack>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useStore } from 'src/stores/useStore';
import { fetchKprData } from 'src/api/api';
import { useMainStore } from 'stores/mainStore';
import { getColumn } from 'src/common/tablesHelper';
import { KprData } from 'src/api/models';
import dayjs from 'dayjs';

const { loadingStore } = useStore();
const mainStore = useMainStore();

const error = ref<null | unknown>(null);

const investProjectId = computed(() => mainStore.investmentProjectId);

const columns = [
  getColumn('operation_name', { label: 'Наименование' }),
  getColumn('end_plan_dt', { label: 'Дата принятия решения' }),
  getColumn('operation_status', { label: 'Статус' }),
];

const kprData = ref<Array<KprData>>([]);
const filteredRows = ref<Array<KprData>>([]);

async function fetchData() {
  try {
    await mainStore.loadInvestmentList();
    loadingStore.startLoading();
    const response = await fetchKprData(investProjectId.value);
    kprData.value = response.kpr_data;
    filteredRows.value = [...response.kpr_data];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

watch(investProjectId, fetchData);
onMounted(async () => {
  await fetchData();
});
</script>

<style lang="scss">
.custom-decisions-table {
  height: 100%;
  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
  }
}
</style>
