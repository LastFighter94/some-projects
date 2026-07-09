<template>
  <div class="serafima-gantt-timeline-unit-lower bg-white q-pa-xs">
    <!-- days -->
    <template v-if="props.zoom === 'day'">
      <span class="text-tertiary" style="font-size: 11px">
        {{ props.unit.time?.format('DD') }}
      </span>
    </template>

    <!-- week -->
    <template v-else-if="props.zoom === 'week'">
      <div class="text-primary" style="font-size: 12px">
        {{ props.unit.label }}
      </div>
      <div class="text-tertiary full-width text-center" style="font-size: 10px">
        {{ props.unit.time?.startOf('week').format('DD') }} -
        {{ props.unit.time?.endOf('week').format('DD') }}
      </div>
    </template>

    <!-- month -->
    <template v-else-if="props.zoom === 'month'">
      <div class="text-secondary" style="font-size: 9px">
        {{ props.unit.time?.format('MM') }}
      </div>
      <div class="text-tertiary full-width text-center" style="font-size: 12px">
        {{ props.unit.time?.format('MMM') }}
      </div>
    </template>

    <!-- year -->
    <template v-else-if="props.zoom === 'year'">
      <div class="text-tertiary" style="font-size: 9px">
        {{ props.unit.time?.format('MM') }}
      </div>
    </template>
    <template v-else>{{ props.unit.label }}</template>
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
}>();
</script>

<style scoped lang="scss">
.serafima-gantt-timeline-unit-lower {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border-right: 1px solid $stroke;
}
</style>
