<template>
  <DashboardBox :title="props.title" style="position: relative">
    <div class="overflow-auto" style="width: 100%; height: 400px">
      <q-table
        :rows-per-page-options="[0]"
        :rows="data"
        :columns="columns"
        row-key="id"
        hide-pagination
        :loading="isLoading"
        flat
        bordered
        class="sticky-thead"
      >
        <template #body="props">
          <q-tr :props="props">
            <q-td v-for="col in props.cols" :key="col.name" :props="props">
              <template v-if="col.name === 'category'">
                {{ props.row[col.name] }}
              </template>

              <template v-if="col.name === 'value_sum'">
                {{ props.row[col.name] }}
              </template>

              <template v-if="col.name === 'comment'">
                <span v-if="props.row[col.name] !== 'NaN'">
                  {{ props.row[col.name] }}
                </span>
                <span v-else class="text-secondary">N/A</span>
              </template>
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { AdditionalOpex } from 'src/api/models';
import { getColumn } from 'src/common/tablesHelper';
import { onMounted, computed, ref, watch } from 'vue';
import { fetchAdditionalOpex } from 'src/api/opex/api';
import { useMainStore } from 'stores/mainStore';

const props = defineProps<{
  title: string;
}>();

const data = ref<Array<AdditionalOpex>>([]);

const isLoading = ref<boolean>(false);
const error = ref<null | unknown>(null);

const mainStore = useMainStore();
const investProjectId = computed(() => mainStore.investmentProjectId);

const columns = [
  getColumn('category', { label: 'Тип' }),
  getColumn('value_sum', { label: 'Значение', align: 'right' }),
  getColumn('comment', { label: 'Причины отклонений' }),
];

async function fetchData() {
  try {
    isLoading.value = true;

    const { items } = await fetchAdditionalOpex(investProjectId.value);

    data.value = items;
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }

  isLoading.value = false;
}

watch(investProjectId, fetchData);

onMounted(async () => {
  await fetchData();
});
</script>

<style lang="scss"></style>
