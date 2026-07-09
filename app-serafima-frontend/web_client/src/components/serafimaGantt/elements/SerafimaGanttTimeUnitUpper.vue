<template>
  <div class="serafima-gantt-timeline-unit-upper bg-white q-pa-xs">
    <span
      v-if="props.width > 120"
      class="text-tertiary text-weight-medium"
      style="font-size: 16px"
    >
      <!-- days -->
      <template v-if="props.zoom === 'day'">
        {{ props.unit.time?.format('MMMM YYYY') }}
      </template>
      <!-- week -->
      <template v-else-if="props.zoom === 'week'">
        {{ props.unit.time?.format('MMMM YYYY') }}
      </template>
      <template v-else>
        {{ props.unit.label }}
      </template>
    </span>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';

const props = defineProps<{
  unit: {
    label: string;
    time: dayjs.Dayjs;
    id: number;
  };
  zoom: 'year' | 'month' | 'week' | 'day';
  width: number;
}>();
</script>

<style scoped lang="scss">
.serafima-gantt-timeline-unit-upper {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border-right: 1px solid $stroke;

  white-space: nowrap;
  overflow: ellipsis;
}
</style>
