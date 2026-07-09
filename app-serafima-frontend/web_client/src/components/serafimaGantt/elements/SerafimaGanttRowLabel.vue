<template>
  <div class="flex no-wrap full-width full-height cursor-pointer">
    <!-- NAME -->
    <div class="row-label-name" @click="emit('clickToRow', props.row)">
      <!-- PADDING BY LEVEL -->
      <div :class="`flex flex-center column-level-${props.level}`" />

      <!-- ICON -->
      <div
        style="flex-shrink: 0; width: 22px; height: 22px; opacity: 0.5"
        :class="`flex flex-center row-expended-${props.isHaveChildren}-${props.isExpanded}`"
      >
        <q-icon
          v-if="props.isHaveChildren"
          name="keyboard_arrow_right"
          size="22px"
          color="secondary"
        />
        <q-icon
          v-else
          name="fiber_manual_record"
          size="10px"
          color="secondary"
          style="opacity: 0.3"
        />
      </div>

      <!-- ROW NAME -->
      <span class="row-label-name-text text-primary text-weight-medium q-pr-sm">
        {{ props.label }}
        <slot name="after-row-label"></slot>
      </span>
    </div>

    <!-- DATE -->
    <div class="row-label-date" @click.stop="emit('clickToDate', props.row)">
      <span :class="startedDateClass">{{ startedDate }}</span>
      <span :class="finishedDateClass">{{ finishedDate }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatDateString } from 'src/common/formatDate';
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';

const emit = defineEmits(['clickToRow', 'clickToDate']);

const props = withDefaults(
  defineProps<{
    id: string;
    label: string;
    startedDate: string;
    finishedDate: string;

    level?: number;

    startedDateClass?: string;
    finishedDateClass?: string;

    isHaveChildren?: boolean;
    isExpanded?: boolean;

    row: SerafimaGanttChartRow;
  }>(),
  {
    level: 0,
    startedDateClass: '',
    finishedDateClass: '',
    isHaveChildren: false,
    isExpanded: false,
  },
);

const startedDate = computed(() =>
  formatDateString(props.startedDate, 'DD.MM.YY'),
);
const finishedDate = computed(() =>
  formatDateString(props.finishedDate, 'DD.MM.YY'),
);
</script>

<style scoped lang="scss">
.row-label-name {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  flex-shrink: 1;

  width: calc(100% - 60px);
  height: 100%;

  user-select: none;

  .row-expended-true-true {
    transform: rotate(90deg);
  }

  @for $i from 1 through 9 {
    .column-level-#{$i} {
      margin-left: #{($i - 1) * 8px};
    }
  }

  .row-label-name-text {
    white-space: nowrap;
    text-overflow: ellipsis;
    width: 100%;
    overflow: hidden;
    text-align: left;
    font-size: 14px;
  }
}

.row-label-date {
  padding: 0px;
  height: 100%;
  width: 60px;

  color: rgba($primary, 0.8);

  font-size: 11px;
  font-weight: 500;

  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-shrink: 0;
  gap: 2px;

  text-align: right;

  span {
    display: inline-block;
    padding-right: 8px;
  }
}
</style>
