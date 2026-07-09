<template>
  <q-toolbar-title shrink class="text-h7 text-weight-medium flex flex-center">
    <!-- TITLE -->
    <div class="gantt-title flex column">
      <div class="text-tertiary text-caption text-weight-medium cursor-pointer">
        {{ mainStore.getInvestmentProjectName }}
      </div>
      <slot name="title">
        <div class="">
          {{ props.title }}
        </div>
      </slot>
    </div>
    <q-space class="q-mx-lg" />

    <!-- RANGE -->
    <!-- <GanttCoreRange v-model="rangeValue" /> -->
    <ser-range-select v-model="rangeValue" />

    <!-- ZOOM -->
    <GanttCoreZoom v-model="zoomValue" />

    <!-- MONITORING -->
    <GanttCoreMonitoring v-if="monitoringValue" v-model="monitoringValue" />
  </q-toolbar-title>

  <q-space />

  <slot name="actions"></slot>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { useUrl } from 'src/composables/useUrl';
import { onMounted, watch, nextTick } from 'vue';
import { Precision } from 'src/components/ganttCore/model';
import { useMainStore } from 'src/stores/mainStore';
import { useGanttHeader } from 'src/components/ganttCore/useGanttHeader';

const emit = defineEmits(['update:modelValue']);
const props = defineProps<{
  title: string;
  modelValue: {
    monitoring: string;
    zoom: Precision;
    from: string;
    to: string;
  };
}>();

const DateFormat = 'YYYY-MM-DD';

const { queryParams } = useUrl();
const mainStore = useMainStore();

const { rangeValue, zoomValue, monitoringValue, updateQueryParams } =
  useGanttHeader(props, emit);

async function initUrlParams() {
  // Monitoring
  monitoringValue.value =
    queryParams.value.monitoring || mainStore.getLatestMonitoring;
  await nextTick();

  // Zoom
  zoomValue.value = (queryParams.value.zoom as Precision) || 'month';
  await nextTick();

  // Range
  const startRange = dayjs().startOf('year').format(DateFormat);
  const endRange = dayjs().add(2, 'year').endOf('year').format(DateFormat);
  const from = queryParams.value.from || startRange;
  const to = queryParams.value.to || endRange;
  rangeValue.value = { from, to };
  await nextTick();
}

onMounted(async () => {
  initUrlParams();
});

watch(() => props.modelValue, updateQueryParams);
</script>

<style scoped lang="scss">
.gantt-title {
  min-width: 300px;
  max-width: 30vw;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
