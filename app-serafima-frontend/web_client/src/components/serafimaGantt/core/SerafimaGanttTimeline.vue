<template>
  <!-- BODY -->
  <div class="full-height full-width" ref="timelineContainer">
    <!-- UPPER -->
    <div class="serafima-gantt-timeline-wrapper">
      <div
        class="serafima-gantt-timeline-units"
        :style="{
          gridTemplateColumns: `repeat(${gridSizeUpper.length}, 1fr)`,
          left: `${timelineLeft}px`,
        }"
      >
        <div
          v-for="(unit, idx) in gridSizeUpper"
          :key="unit.id"
          class="serafima-gantt-timeline-unit"
          :style="{
            width: `${unit.width}px`,
          }"
        >
          <div
            v-if="idx === 0"
            :style="{
              display: 'block',
              width: `${-timelineLeft}px`,
              backgroundColor: '#f5f5f5',
            }"
          />
          <slot
            name="timeline-unit-upper"
            :unit="unit"
            :zoom="props.zoomSetting.baseZoom"
            :width="unit.width"
          >
            {{ unit.label }}
          </slot>
          <div
            v-if="idx === gridSizeUpper.length - 1"
            :style="{
              display: 'block',
              width: `${colWidth + timelineLeft}px`,
              backgroundColor: '#f5f5f5',
            }"
          />
        </div>
      </div>
    </div>

    <!-- LOWER -->
    <div class="serafima-gantt-timeline-wrapper">
      <div
        class="serafima-gantt-timeline-units"
        :style="{
          gridTemplateColumns: `repeat(${props.visibleColCount ?? 0}, ${colWidth}px)`,
          left: `${timelineLeft}px`,
        }"
      >
        <div
          v-for="unit in gridSizeLower"
          :key="unit.id"
          class="serafima-gantt-timeline-unit"
        >
          <slot
            name="timeline-unit-lower"
            :unit="unit"
            :zoom="props.zoomSetting.baseZoom"
          >
            {{ unit.label }}
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import dayjs from 'dayjs';
import { ZoomSetting, TimelineUnit } from 'src/components/serafimaGantt/models';

const props = defineProps<{
  left: number;
  visibleColCount: number;
  colWidth: number;
  chartStart: string;
  zoomSetting: ZoomSetting;
}>();

const timelineContainer = ref<HTMLElement | null>(null);

const timelineLeft = computed(() => -props.left % props.colWidth);

function fillLowerUnit(idx: number): TimelineUnit {
  const time = dayjs(props.chartStart)?.add(idx, props.zoomSetting.lowerZoom);

  return {
    id: idx,
    idx,
    time,
    label: time?.format(props.zoomSetting.lowerFormat) ?? '',
    size: 1,
    width: props.colWidth,
  };
}

const gridSizeLower = computed(() => {
  const startCol = Math.floor(props.left / props.colWidth) || 0;
  const grid = Array.from({ length: props.visibleColCount }, (_, i) =>
    fillLowerUnit(startCol + i),
  );

  return grid;
});

const gridSizeUpper = computed(() => {
  const grid: Array<TimelineUnit> = [];

  gridSizeLower.value.forEach((unit) => {
    const label = dayjs(unit.time).format(props.zoomSetting.upperFormat);
    const elem = grid.find((u) => u.label === label);

    if (elem) {
      elem.size += 1;
      elem.width = elem.size * props.colWidth;
    } else {
      grid.push({
        ...unit,
        label,
        size: 1,
        width: props.colWidth,
      });
    }
  });

  return grid;
});
</script>

<style scoped lang="scss">
.serafima-gantt-timeline-wrapper {
  position: relative;
  height: 50%;
}

.serafima-gantt-timeline-units {
  position: relative;
  height: 100%;

  display: grid;
  width: fit-content;
}

.serafima-gantt-timeline-unit {
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
