<template>
  <!-- BODY -->
  <q-page class="full-height q-pa-md relative row q-gutter-md">
    <template v-if="!loadingStore.isLoading && !error">
      <DashboardEditorBuilder />
      <DashboardEditorViewer />
    </template>
    <ErrorData v-if="!loadingStore.isLoading && error" :error="error" />

    <!-- HEADER -->
    <DashboardEditorHeader
      :loading="isSubmit"
      @save-dashboard="saveDashboard"
    />
  </q-page>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'src/stores/useStore';
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';
import { onMounted, ref, watch } from 'vue';
import cloneDeep from 'lodash.clonedeep';
import { StorageDashboardSchema } from 'src/modules/dashboard/types';
import { fetchDashboard, updateDashboard } from '../api/api';
import { generateMeta } from '../helpers/generateMeta';

const dashboardStore = useDashboardStore();

const { loadingStore, mainStore } = useStore();

const route = useRoute();
const router = useRouter();

const error = ref<null | unknown>(null);
const isSubmit = ref(false);

async function fetchData(key: string) {
  loadingStore.startLoading();
  try {
    const response = await fetchDashboard(`${key}`);

    dashboardStore.editDashboard = cloneDeep(response?.data ?? []);
    dashboardStore.savedDashboard = response?.data ?? [];
    dashboardStore.meta = response?.meta ?? null;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

async function saveDashboard() {
  isSubmit.value = true;
  try {
    const dashboard = {
      data: dashboardStore.editDashboard,
      meta: generateMeta(dashboardStore.meta?.id),
    } as StorageDashboardSchema;
    await updateDashboard(`${dashboardStore.key}`, dashboard);
    dashboardStore.savedDashboard = cloneDeep(dashboard.data);
    dashboardStore.editDashboard = cloneDeep(dashboard.data);
    dashboardStore.meta = dashboard.meta;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isSubmit.value = false;
  }
}

async function replaceUrlAndFetchData() {
  const key =
    (route.params.key as string) ||
    String(mainStore.investmentProjectId) ||
    'default';
  const tab = (route.params.tab as string) || undefined;

  router.replace({
    name: 'dashboardEditor',
    params: { key, tab },
  });

  dashboardStore.key = key;

  if (key) {
    await fetchData(key);
  }
}

onMounted(async () => {
  await replaceUrlAndFetchData();
});

watch(() => route.params.key, replaceUrlAndFetchData);
watch(
  () => route.params.tab,
  () => {
    dashboardStore.tab = route.params.tab as string;
  },
  { immediate: true },
);
watch(
  () => dashboardStore.tab,
  () => {
    router.replace({
      name: 'dashboardEditor',
      params: {
        key: dashboardStore.key,
        tab: dashboardStore.tab,
      },
    });
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
