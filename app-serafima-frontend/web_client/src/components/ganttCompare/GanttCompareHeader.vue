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
    <ser-range-select v-model="rangeValue" />
    <!-- <GanttCoreRange v-model="rangeValue" /> -->

    <!-- ZOOM -->
    <GanttCoreZoom v-model="zoomValue" />

    <!-- MONITORING -->
    <GanttCoreMonitoring
      v-if="monitoringValue"
      v-model="monitoringValue"
      :options="monitoringOptions"
    />
    и
    <GanttCoreMonitoring
      v-if="monitoring2Value"
      v-model="monitoring2Value"
      :options="monitoring2Options"
    />

    <q-toggle
      v-model="leadValue"
      :label="`Опережение`"
      :style="{ fontSize: '13px' }"
      class="text-secondary"
      color="accent"
      size="xs"
    >
      <q-tooltip :delay="300" class="bg-navbar" :style="{ fontSize: '13px' }">
        Отображать опережение плана
      </q-tooltip>
    </q-toggle>
  </q-toolbar-title>

  <q-space />

  <slot name="actions"></slot>
</template>

<script setup lang="ts">
import { computed, onMounted, watch, nextTick } from 'vue';
import { useUrl } from 'src/composables/useUrl';
import dayjs from 'dayjs';
import { Precision } from 'src/components/ganttCore/model';
import { useMainStore } from 'src/stores/mainStore';
import { useGanttHeader } from 'src/components/ganttCore/useGanttHeader';

const emit = defineEmits(['update:modelValue']);
const props = defineProps<{
  title: string;
  modelValue: {
    monitoring: string;
    monitoring2: string;
    zoom: Precision;
    from: string;
    to: string;
    lead: boolean;
  };
}>();

const DateFormat = 'YYYY-MM-DD';

const { rangeValue, zoomValue, monitoringValue, updateQueryParams } =
  useGanttHeader(props, emit);

const { queryParams } = useUrl();
const mainStore = useMainStore();

const monitoring2Value = computed({
  get: () => props.modelValue.monitoring2,
  set: (value) => {
    emit('update:modelValue', { ...props.modelValue, monitoring2: value });
  },
});

const monitoringOptions = computed(() =>
  mainStore.monitoringList.filter((el) => el !== monitoring2Value.value),
);
const monitoring2Options = computed(() =>
  mainStore.monitoringList.filter((el) => el !== monitoringValue.value),
);

const leadValue = computed({
  get: () => props.modelValue.lead,
  set: (value) => {
    emit('update:modelValue', { ...props.modelValue, lead: value });
  },
});

async function initUrlParams() {
  // Monitoring
  monitoringValue.value =
    queryParams.value.monitoring || mainStore.getFirstMonitoring;
  await nextTick();

  // Monitoring
  monitoring2Value.value =
    queryParams.value.monitoring2 || mainStore.getSecondMonitoring;
  await nextTick();

  // Zoom
  zoomValue.value =
    (queryParams.value.zoom as Precision) || zoomValue.value || 'month';
  await nextTick();

  // Lead
  leadValue.value = queryParams.value.lead === 'true';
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
