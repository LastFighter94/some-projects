<template>
  <RightDialogPanel
    :modelValue="!!uiStore.dashboardUploadDataFunction"
    persistent
    @close="uiStore.dashboardUploadDataFunction = null"
  >
    <DashboardUploadData @close="uiStore.dashboardUploadDataFunction = null" />
  </RightDialogPanel>
</template>

<script setup lang="ts">
// TODO: перенести в дашборд стор
import { useStore } from 'src/stores/useStore';

const { uiStore } = useStore();
</script>

<style scoped lang="scss"></style>
