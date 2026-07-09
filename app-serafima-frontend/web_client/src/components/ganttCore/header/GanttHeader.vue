<template>
  <q-toolbar-title shrink class="text-h7 text-weight-medium flex flex-center">
    <!-- TITLE -->
    <div class="gantt-title flex column">
      <div class="text-tertiary text-caption text-weight-medium cursor-pointer">
        {{ mainStore.getInvestmentProjectName }}
      </div>

      <div class="flex flex-center no-wrap">
        <q-btn
          v-if="queryParams.back"
          dense
          flat
          icon="arrow_back"
          class="q-mr-md"
          :to="{ name: queryParams.back }"
        ></q-btn>
        <div v-if="queryParams.title" class="gantt-title">
          {{ queryParams.title }}
        </div>
        <div v-else>Серафима</div>
      </div>
    </div>

    <q-space class="q-mx-lg" />

    <!-- RANGE -->
    <GanttCoreRange v-model="rangeValue" />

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
import { Precision, DateRange } from 'src/components/ganttCore/model';
import { useMainStore } from 'src/stores/mainStore';
import { useGanttHeader } from 'src/components/ganttCore/useGanttHeader';
import { formatDateString } from 'src/common/formatDate';

const emit = defineEmits(['update:modelValue']);
const props = defineProps<{
  rangeLimit: DateRange;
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

// отдельная инициализация ренджа чтобы период ставился в соответствии с периодом из запроса
function initRange() {
  const earliest = formatDateString(props.rangeLimit.earliest, DateFormat);
  const latest = formatDateString(props.rangeLimit.latest, DateFormat);
  const startRange = dayjs().startOf('year').format(DateFormat);
  const endRange = dayjs().add(2, 'year').endOf('year').format(DateFormat);
  const from = queryParams.value.from || earliest || startRange;
  const to = queryParams.value.to || latest || endRange;
  rangeValue.value = { from, to };
}

async function initUrlParams() {
  // Monitoring
  monitoringValue.value =
    queryParams.value.monitoring || mainStore.getLatestMonitoring;
  await nextTick();

  // Zoom
  zoomValue.value = (queryParams.value.zoom as Precision) || 'month';
  await nextTick();
}

onMounted(async () => {
  await mainStore.loadMonitoringList();
  initUrlParams();
});

watch(() => props.modelValue, updateQueryParams);

watch(() => props.rangeLimit, initRange);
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
