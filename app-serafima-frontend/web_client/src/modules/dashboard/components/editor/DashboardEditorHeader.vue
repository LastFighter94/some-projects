<template>
  <TeleportTarget to="#header-actions">
    <!-- <q-btn
      v-if="isProd"
      icon="cloud_download"
      unelevated
      no-caps
      color="secondary"
      label="DEV"
      @click="emit('loadDevDashboard')"
    /> -->
    <q-btn
      icon="save"
      unelevated
      no-caps
      class="q-ml-md"
      color="accent"
      label="Сохранить"
      :loading="loading"
      :disable="!isModify"
      @click="emit('saveDashboard')"
    >
      <DashboardEditorMetaInfo :meta="dashboardStore.meta" />
    </q-btn>
  </TeleportTarget>

  <!-- HEADER -->
  <TeleportTarget to="#header-center">
    <DashboardHeader />
  </TeleportTarget>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';

const emit = defineEmits(['saveDashboard', 'loadDevDashboard']);
defineProps<{ loading: boolean }>();

const dashboardStore = useDashboardStore();

// const isProd = computed(() => window.location.origin.includes('//serafima.dl'));

const isModify = computed(() => dashboardStore.isModify);
</script>

<style scoped lang="scss"></style>
