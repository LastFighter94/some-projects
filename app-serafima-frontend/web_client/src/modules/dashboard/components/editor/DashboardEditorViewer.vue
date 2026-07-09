<template>
  <div
    class="overflow-hidden full-height relative"
    :class="{
      'col border': showPreview,
      'col-1 column align-center': !showPreview,
    }"
  >
    <template v-if="showPreview">
      <!-- BUTTON HIDE PREVIEW -->
      <div
        v-if="showPreview"
        class="absolute flex justify-center items-center hover"
        style="top: 0; right: 0; z-index: 1"
      >
        <q-btn
          outline
          unelevated
          icon="arrow_right"
          color="tertiary"
          class="bg-white"
          size="12px"
          label="Скрыть предпросмотр"
          @click="showPreview = !showPreview"
        />
      </div>
      <div v-if="showPreview" class="scale-x2 overflow-auto">
        <DashboardViewerBody
          v-if="dashboardStore.editDashboard"
          :tabName="dashboardStore.tab ?? ''"
          :dashboard="dashboardStore.editDashboard"
        />
      </div>
    </template>

    <!-- SHOW BUTTON -->
    <template v-else-if="!showPreview">
      <q-btn
        outline
        unelevated
        icon="visibility"
        color="tertiary"
        @click="showPreview = !showPreview"
      >
        <q-tooltip>Предпросмотр</q-tooltip>
      </q-btn>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';

const dashboardStore = useDashboardStore();

const showPreview = ref(true);
</script>

<style scoped lang="scss">
.scale-x2 {
  transform: scale(0.5); /* Масштабируем содержимое на 50% */
  transform-origin: 0 0; /* Точка начала масштабирования (левый верхний угол) */
  height: 200%;
  width: 200%;
}

.hover {
  opacity: 0;
  &:hover {
    opacity: 1;
  }
}
</style>
