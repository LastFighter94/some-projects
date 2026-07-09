<template>
  <q-tooltip
    v-if="item"
    anchor="top left"
    self="bottom left"
    class="tooltip-body bg-white text-primary q-px-none shadow-1"
  >
    <div class="row q-px-md q-pb-md q-pt-sm tooltip-title">
      {{ props.item?.operation_name }}
    </div>
    <div class="row align-center q-px-md">
      <span class="tooltip-avatar tooltip-avatar-1" />
      <span class="tooltip-title q-ml-md" style="width: 70px">
        {{ monitoringName1 }}
      </span>
      <span class="tooltip-text q-mx-sm">
        {{ formatDateString(props.item?.started_plan) }} &mdash;
        {{ formatDateString(props.item?.finished_plan) }}
      </span>
    </div>
    <div v-if="monitoringName2" class="tooltip-line"></div>
    <div v-if="monitoringName2" class="row align-center q-px-md">
      <span class="tooltip-avatar tooltip-avatar-2" />
      <span class="tooltip-title q-ml-md" style="width: 70px">
        {{ monitoringName2 }}
      </span>
      <span class="tooltip-text q-mx-sm">
        {{ formatDateString(props.item?.compare_started_fact) }} &mdash;
        {{ formatDateString(props.item?.compare_finished_fact) }}
      </span>
    </div>
    <div class="q-pb-sm"></div>
  </q-tooltip>
</template>

<script setup lang="ts">
import { formatDateString } from 'src/common/formatDate';
import { computed } from 'vue';
import { GanttItemWithCompare } from './model';

const props = defineProps<{
  item: GanttItemWithCompare | null;
}>();

const monitoringName1 = computed(() => {
  const match = props.item?.monitoring?.split(' ');
  return match?.[1] || props.item?.monitoring;
});

const monitoringName2 = computed(() => {
  const match = props.item?.compare_monitoring?.split(' ');
  return match?.[1] || props.item?.compare_monitoring;
});
</script>

<style scoped lang="scss">
.tooltip-body {
  border-radius: 12px;
  overflow: hidden;
  max-width: 400px;
  padding: 12px;
}
.tooltip-title {
  font-size: 16px;
  line-height: 20px;
  color: $primary;
  font-weight: 500;
}
.tooltip-text {
  font-size: 14px;
  line-height: 20px;
  color: $secondary;
  font-weight: 400;
}
.tooltip-line {
  margin: 12px 0;
  width: 100%;
  border: 1px solid $stroke;
}
.tooltip-avatar {
  display: inline-block;
  width: 32px;
  height: 32px;
  border-radius: 999px;
}
.tooltip-avatar-1 {
  background: #209372;
}
.tooltip-avatar-2 {
  background: repeating-linear-gradient(
    -45deg,
    #209372,
    #209372 8px,
    #369e80 8px,
    #369e80 16px
  );
}
</style>
