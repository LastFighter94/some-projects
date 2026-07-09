<template>
  <!-- EDITOR -->
  <div v-if="dashboardData" class="col full-height overflow-auto">
    <!-- TABS EDITOR -->
    <div v-show="currentScreen === 'tab'" class="dashboard-table-tabs-wrapper">
      <DashboardEditorBuilderTabs
        v-model="dashboardStore.editDashboard"
        @showTab="selectedTab = $event"
      />
      <div
        v-if="!dashboardStore.editDashboard?.length"
        class="flex flex-center q-ma-lg"
      >
        <q-btn
          unelevated
          no-caps
          color="accent"
          icon="content_copy"
          label="Копировать со старого дашборда"
          :loading="isCopyLoad"
          @click="onCopy"
        />
      </div>
    </div>

    <!-- WIDGET EDITOR -->
    <div v-show="currentScreen === 'widget'" class="full-height">
      <div class="text-h6 text-tertiary dashboard-table-widget-header">
        <q-btn
          flat
          icon="arrow_back"
          class="q-mr-sm"
          @click="selectedTab = null"
        />
        <div>
          Таб:
          <span class="text-h7 text-primary">{{ selectedTab?.label }}</span>
        </div>
        <q-space />
      </div>
      <div class="dashboard-table-widget-wrapper">
        <DashboardEditorBuilderWidgets
          v-if="selectedTab"
          v-model="selectedTab.children"
          :tab="selectedTab"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';
import { DashboardSchema, DashboardTab } from 'src/modules/dashboard/types';
import { copyOldDashboard } from 'src/modules/dashboard/helpers/copyOldDashboard';
import debounce from 'lodash.debounce';

const dashboardStore = useDashboardStore();

const selectedTab = ref<DashboardTab | null>(null);
const selectedWidget = ref<string>();

const dashboardData = ref<DashboardSchema | null>(null);

const currentScreen = computed(() => {
  if (selectedTab.value) {
    return 'widget';
  }
  return 'tab';
});

const isCopyLoad = ref(false);
const onCopy = async () => {
  isCopyLoad.value = true;
  if (!dashboardStore.key) {
    return;
  }

  const data = await copyOldDashboard(dashboardStore.key);
  dashboardStore.editDashboard = data;

  isCopyLoad.value = false;
};

const updateIsModify = debounce(() => {
  dashboardStore.isModify =
    JSON.stringify(dashboardStore.savedDashboard) !==
    JSON.stringify(dashboardStore.editDashboard);
}, 1000);

onMounted(async () => {
  dashboardData.value = dashboardStore.editDashboard;

  if (dashboardStore.tab) {
    selectedTab.value =
      dashboardStore.editDashboard.find(
        (tab) => tab.uid === dashboardStore.tab,
      ) ?? null;
  }
});

watch(selectedTab, () => {
  dashboardStore.tab = selectedTab.value?.uid ?? '';
  selectedWidget.value = undefined;
});

watch(() => dashboardStore.editDashboard, updateIsModify, { deep: true });
</script>

<style lang="scss">
.dashboard-table-tabs-wrapper {
  height: 100%;
  overflow-y: auto;
  position: relative;
}

.dashboard-table-widget-header {
  display: flex;
  justify-items: center;
  align-items: center;
  height: 40px;
  padding-bottom: 10px;
}
.dashboard-table-widget-wrapper {
  height: calc(100% - 40px);
  overflow-y: auto;
  position: relative;
}
</style>
