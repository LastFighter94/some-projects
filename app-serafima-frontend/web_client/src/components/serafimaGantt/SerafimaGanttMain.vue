<template>
  <div class="serafima-gantt-container">
    <!-- HEADER -->
    <div
      class="serafima-gantt-header-wrapper"
      :style="{ height: `${props.headerHeight}px` }"
    >
      <div
        class="serafima-gantt-header"
        :style="{ width: `${props.sidebarWidth}px` }"
      >
        <slot name="serafima-gantt-header">
          <SerafimaGanttTitleLabel />
        </slot>
      </div>
      <div
        class="serafima-gantt-timeline"
        :style="{ maxWidth: `${chartWidth}px` }"
      >
        <SerafimaGanttTimeline
          :left="scrollPositionX"
          :colWidth="colWidth"
          :visibleColCount="visibleColCount"
          :chartStart="chartRange.begin"
          :zoomSetting="zoomSetting"
        >
          <template #timeline-unit-upper="{ unit, width }">
            <slot
              name="timeline-unit-upper"
              :unit="unit"
              :zoom="zoom"
              :width="width"
            >
              <SerafimaGanttTimeUnitUpper
                :unit="unit"
                :zoom="zoom"
                :width="width"
              />
            </slot>
          </template>
          <template #timeline-unit-lower="{ unit }">
            <slot name="timeline-unit-lower" :unit="unit" :zoom="zoom">
              <SerafimaGanttTimeUnitLower :unit="unit" :zoom="zoom" />
            </slot>
          </template>
        </SerafimaGanttTimeline>
      </div>
    </div>

    <!-- BODY -->
    <div class="serafima-gantt-body-wrapper">
      <div
        ref="scrollableSidebar"
        class="serafima-gantt-sidebar-wrapper"
        :style="{ width: `${props.sidebarWidth}px` }"
      >
        <SerafimaGanttSidebar
          :rows="viewportRows"
          :rowHeight="props.rowHeight"
          :scrollPositionY="scrollPositionY"
          :chartWidth="chartWidth"
          @clickToRow="emit('clickToRow', $event)"
          @clickToDate="emit('clickToDate', $event)"
        >
          <template #after-row-label="{ row }">
            <slot name="after-row-label" :row="row" :settings="settings">
              <SerafimaGanttRowLabelTooltipTwo
                v-if="settings.view === '2bars'"
                :row="row"
              />
              <SerafimaGanttRowLabelTooltipOne
                v-if="settings.view === '1bar'"
                :row="row"
              />
            </slot>
          </template>
        </SerafimaGanttSidebar>
      </div>

      <!-- Background GRID -->
      <SerafimaGanttGrid
        :top="scrollPositionY"
        :left="scrollPositionX"
        :colWidth="colWidth"
        :rowHeight="rowHeight"
        :visibleRowCount="visibleRowCount"
        :visibleColCount="visibleColCount"
        :leftPadding="props.sidebarWidth"
        :style="{ maxWidth: `${chartWidth}px`, maxHeight: `${chartHeight}px` }"
      />

      <!-- CONTENT WRAPPER -->
      <div
        class="serafima-gantt-content-wrapper"
        ref="scrollableContent"
        :style="{
          height: `calc(100% - ${props.headerHeight}px)`,
          width: `calc(100% - ${props.sidebarWidth}px)`,
        }"
      >
        <div :style="`height: ${hiddenTopHeight}px`" />

        <!-- CONTENT -->
        <SerafimaGanttRows
          :rows="viewportRows"
          :rowHeight="props.rowHeight"
          :scrollPositionY="scrollPositionY"
          :chartWidth="chartWidth"
        >
          <template #bar="{ row, chart, label }">
            <slot
              name="bar"
              :row="row"
              :chart="chart"
              :label="label"
              :settings="settings"
            >
              <SerafimaGanttRowBarTwo
                v-if="settings.view === '2bars'"
                :row="row"
                :chart="chart"
                :label="label"
                @click="emit('clickToBar', row)"
              />
              <SerafimaGanttRowBarOne
                v-if="settings.view === '1bar'"
                :row="row"
                :chart="chart"
                :label="label"
                @click="emit('clickToBar', row)"
              />
            </slot>
          </template>
        </SerafimaGanttRows>

        <div :style="`height: ${hiddenBottomHeight}px`" />
      </div>

      <!-- SETTINGS -->
      <div class="serafima-gantt-settings-button">
        <SerafimaGanttSettings v-model:settings="settings" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { LocalStorage } from 'quasar';
import {
  SerafimaGanttRow,
  SerafimaGanttSettingsType,
} from 'src/components/serafimaGantt/models';
import dayjs from 'dayjs';
import {
  getRoundedDateRange,
  getZoomSetting,
  getRangeDifference,
  calculateBarWidth,
  calculateBarLeft,
} from './serafimaGantt';

const emit = defineEmits(['clickToRow', 'clickToDate', 'clickToBar']);

const props = withDefaults(
  defineProps<{
    rows: Array<SerafimaGanttRow>;
    sidebarWidth?: number;
    headerHeight?: number;
    rowHeight?: number;
    chartStart?: string;
    chartEnd?: string;
    zoom?: 'year' | 'month' | 'week' | 'day';
  }>(),
  {
    sidebarWidth: 350,
    headerHeight: 80,
    rowHeight: 54,
    chartStart: dayjs().startOf('year').format('YYYY-MM-DD'),
    chartEnd: dayjs().endOf('year').format('YYYY-MM-DD'),
    zoom: 'month',
  },
);

const scrollableContent = ref<HTMLDivElement>();
const scrollableSidebar = ref<HTMLDivElement>();

// Настройки внешнего вида
const settings = ref<SerafimaGanttSettingsType>({
  view: '2bars',
});

// Положение скрола
const scrollPositionX = ref(0);
const scrollPositionY = ref(0);
// количество видимых элементов на экране
const visibleRowCount = ref(0);
const visibleColCount = ref(0);

const zoomSetting = computed(() => getZoomSetting(props.zoom));

const colWidth = computed(() => zoomSetting.value.lowerWidth ?? 60);

// Подготовленные строки
const computedRows = computed(() =>
  props.rows.map((item, idx) => {
    const { begin: rangeBegin, end: rangeEnd } = getRoundedDateRange(
      props.chartStart,
      props.chartEnd,
      zoomSetting.value.baseZoom,
    );

    const begin = rangeBegin.isBefore(item.begin)
      ? item.begin
      : rangeBegin.format('YYYY-MM-DD');
    const end = rangeEnd.isBefore(item.end)
      ? rangeEnd.format('YYYY-MM-DD')
      : item.end;

    return {
      ...item,
      chart: {
        idx,
        begin,
        end,
        chartBegin: rangeBegin.format('YYYY-MM-DD'),
        chartEnd: rangeEnd.format('YYYY-MM-DD'),
        size: getRangeDifference(begin, item.end, zoomSetting.value.lowerZoom),
        width: calculateBarWidth(
          begin,
          end,
          colWidth.value,
          zoomSetting.value.lowerZoom,
        ),
        left: calculateBarLeft(
          rangeBegin.format('YYYY-MM-DD'),
          begin,
          colWidth.value,
          zoomSetting.value.lowerZoom,
        ),
      },
    };
  }),
);

// Отображаемые строки
const viewportRows = computed(() =>
  computedRows.value.slice(
    scrollPositionY.value / props.rowHeight,
    scrollPositionY.value / props.rowHeight + visibleRowCount.value,
  ),
);

// Временной диапазон
const chartRange = computed(() => {
  // TODO: расчет даты начала и конца по данным

  const { begin, end } = getRoundedDateRange(
    props.chartStart,
    props.chartEnd,
    props.zoom,
  );
  return {
    begin: begin.format('YYYY-MM-DD'),
    end: end.format('YYYY-MM-DD'),
  };
});

// Высота скрытых строк
const hiddenTopHeight = computed(() => {
  const startRow = Math.floor(scrollPositionY.value / props.rowHeight);
  return props.rowHeight * startRow;
});

const hiddenBottomHeight = computed(() => {
  const startRow = Math.floor(scrollPositionY.value / props.rowHeight);

  const hiddenBottomRowsCount =
    props.rows.length - startRow - visibleRowCount.value - 1;

  return props.rowHeight * hiddenBottomRowsCount;
});

const chartWidth = computed(() => {
  const { begin: rangeBegin, end: rangeEnd } = getRoundedDateRange(
    props.chartStart,
    props.chartEnd,
    zoomSetting.value.lowerZoom,
  );

  const diff = getRangeDifference(
    rangeBegin.format('YYYY-MM-DD'),
    rangeEnd.format('YYYY-MM-DD'),
    zoomSetting.value.lowerZoom,
  );

  return diff * zoomSetting.value.lowerWidth;
});

const chartHeight = computed(() => props.rows.length * props.rowHeight);

// Обработчик изменения скрола
const handleScroll = () => {
  scrollPositionY.value = scrollableContent.value?.scrollTop || 0;
  scrollPositionX.value = scrollableContent.value?.scrollLeft || 0;
};

function calcVisibleRows() {
  if (!scrollableContent.value) return;

  visibleRowCount.value =
    Math.ceil(scrollableContent.value.clientHeight / props.rowHeight) + 1;

  visibleColCount.value =
    Math.ceil(scrollableContent.value.clientWidth / colWidth.value) + 1;
}

function handleVerticalScroll(event: WheelEvent) {
  if (!scrollableContent.value) return;

  scrollableContent.value.scrollTop +=
    event.deltaY > 0 ? props.rowHeight : -props.rowHeight;
}

function readSettings() {
  const value = LocalStorage.getItem('SerafimaGanttSettings');
  if (value && typeof value === 'object' && 'view' in value) {
    settings.value = value as SerafimaGanttSettingsType;
  }
}

function saveSettings() {
  LocalStorage.set('SerafimaGanttSettings', settings.value);
}

onMounted(() => {
  calcVisibleRows();
  scrollableContent.value?.addEventListener('scroll', handleScroll);
  scrollableSidebar.value?.addEventListener('wheel', handleVerticalScroll);
  window?.addEventListener('resize', calcVisibleRows);
  readSettings();
});

onUnmounted(() => {
  scrollableContent.value?.removeEventListener('scroll', handleScroll);
  scrollableSidebar.value?.removeEventListener('wheel', handleVerticalScroll);
  window?.removeEventListener('resize', calcVisibleRows);
});

watch(colWidth, calcVisibleRows);
watch(settings, saveSettings);
</script>

<style scoped lang="scss">
.serafima-gantt-container {
  position: relative;
  display: block;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background-color: $bg;

  .serafima-gantt-header-wrapper {
    display: flex;
    min-height: 40px;

    .serafima-gantt-header {
      border-right: 1px solid $stroke;
    }

    .serafima-gantt-timeline {
      flex: 1;
      overflow: hidden;
      height: 100%;

      border-bottom: 1px solid $stroke;
      border-right: 1px solid $stroke;
    }
  }

  .serafima-gantt-body-wrapper {
    display: flex;
    height: 100%;

    position: relative;

    .serafima-gantt-sidebar-wrapper {
      position: relative;
      overflow: hidden;
      height: 100%;

      border-right: 1px solid $stroke;
    }

    .serafima-gantt-content-wrapper {
      flex: 1;
      overflow: auto;
      width: 100%;
      position: relative;

      // .content-y-viewport {
      //   display: inline-block;
      //   position: relative;
      // }
      // .content-x-viewport {
      //   display: inline-block;
      //   position: relative;
      //   overflow: hidden;
      // }
      // z-index: 0;
    }
  }

  .serafima-gantt-settings-button {
    position: absolute;
    top: 0;
    right: 0px;
    background-color: rgba($bg, 0.9);
    padding: 0px;

    opacity: 0.8;
    transition: all 0.3s;
    border-bottom-left-radius: 8px;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
