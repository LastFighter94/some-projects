<template>
  <div
    class="serafima-gantt-grid-wrapper"
    :style="{ left: `${leftPadding}px` }"
  >
    <div
      class="serafima-gantt-grid-container"
      :style="{
        gridTemplateColumns: `repeat(${props.visibleColCount ?? 0}, ${colWidth}px)`,
        left: `${gridLeft}px`,
        top: `${gridTop}px`,
      }"
    >
      <div
        v-for="unit in gridSize"
        :key="unit"
        :style="`height: ${rowHeight}px;`"
        class="serafima-gantt-grid-item"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  top: number;
  left: number;
  visibleColCount: number;
  visibleRowCount: number;
  colWidth: number;
  rowHeight: number;
  leftPadding: number;
}>();

const gridSize = computed(() => props.visibleColCount * props.visibleRowCount);

const gridLeft = computed(() => -props.left % props.colWidth);

const gridTop = computed(() => -(props.top % props.rowHeight));
</script>

<style scoped lang="scss">
.serafima-gantt-grid-wrapper {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 0;
  overflow: hidden;
  position: absolute;
}

.serafima-gantt-grid-container {
  display: grid;
  width: fit-content;
  position: absolute;
}

.serafima-gantt-grid-item {
  border-right: 1px solid $stroke;
  border-bottom: 1px solid $stroke;
}
</style>
