<template>
  <RightSideBar
    v-if="isOpenMsgPanelState"
    :isOpenMsgPanelState="isOpenMsgPanelState"
    :msgPanelName="msgPanelName"
    @close="onClose"
    @refreshNews="dashboardStore.refreshNews++"
  />
</template>

<script setup lang="ts">
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';
import { computed } from 'vue';

type TypePanel = 'oper-news' | 'milestone-news' | '';

const dashboardStore = useDashboardStore();

const isOpenMsgPanelState = computed(() => !!dashboardStore.nameCreateMsgPanel);

const msgPanelName = computed(
  () => (dashboardStore.nameCreateMsgPanel as TypePanel) ?? '',
);

const onClose = () => {
  dashboardStore.nameCreateMsgPanel = null;
};
</script>

<style scoped lang="scss"></style>
