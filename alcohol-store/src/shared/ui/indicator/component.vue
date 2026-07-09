<template>
  <div
    ref="slider"
    :class="[b(), { disabled }]"
    :aria-disabled="disabled"
    @click="onTrackClick"
  >
    <div :class="b('track')">
      <div :class="b('range')" :style="rangeStyle" />
      <div
        :class="b('thumb')"
        :style="thumbStyle"
        @mousedown.prevent="onStartDragMouse"
        @touchstart.prevent="onStartDragTouch"
      >
        <div v-if="isPercentage || showLabel" :class="b('label')">
          {{ currentPercent }}%
        </div>
      </div>
    </div>

    <div
      v-if="isDragging"
      :class="b('drag-overlay')"
      @mousemove="onDragMouse"
      @mouseup="stopDragMouse"
    />

    <div
      v-if="isTouchDragging"
      :class="b('drag-overlay')"
      @touchmove.prevent="onDragTouch"
      @touchend="stopDragTouch"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useStyle } from '@/shared/lib/style';
import type {
  IIndicatorProps,
  IIndicatorEmits,
} from '~/shared/ui/indicator/model';

const props = withDefaults(defineProps<IIndicatorProps>(), {
  step: 1,
  disabled: false,
  isPercentage: false,
});

const emit = defineEmits<IIndicatorEmits>();
const { b } = useStyle('ui-indicator');

const localValue = ref(props.modelValue);
const slider = ref<HTMLElement | null>(null);

const isDragging = ref(false);
const isTouchDragging = ref(false);
const showLabel = ref(false);
let hideTimeout: number | null = null;

watch(
  () => props.modelValue,
  (val) => {
    localValue.value = val;
  },
);

function percent(value: number) {
  return Math.max(0, Math.min(100, value));
}

const currentPercent = computed(() => Math.round(percent(localValue.value)));

const rangeStyle = computed(() => ({
  width: `${percent(localValue.value)}%`,
}));

const thumbStyle = computed(() => ({
  left: `${percent(localValue.value)}%`,
}));

function triggerLabel() {
  showLabel.value = true;
  if (hideTimeout) clearTimeout(hideTimeout);
  hideTimeout = window.setTimeout(() => {
    showLabel.value = false;
  }, 1500);
}

function handleDrag(clientX: number) {
  if (!slider.value) return;

  const rect = slider.value.getBoundingClientRect();
  const ratio = (clientX - rect.left) / rect.width;
  let newValue = Math.round((ratio * 100) / props.step) * props.step;
  newValue = Math.max(0, Math.min(100, newValue));

  localValue.value = newValue;
  emit('update:modelValue', newValue);

  triggerLabel();
}

function onStartDragMouse(e: MouseEvent) {
  if (props.disabled) return;
  e.preventDefault();
  isDragging.value = true;
  handleDrag(e.clientX);
}

function onStartDragTouch(e: TouchEvent) {
  if (props.disabled || e.touches.length === 0) return;
  e.preventDefault();
  isTouchDragging.value = true;
  handleDrag(e.touches[0].clientX);
}

function onDragMouse(e: MouseEvent) {
  handleDrag(e.clientX);
}

function stopDragMouse() {
  isDragging.value = false;
}

function onDragTouch(e: TouchEvent) {
  if (e.touches.length > 0) {
    handleDrag(e.touches[0].clientX);
  }
}

function stopDragTouch() {
  isTouchDragging.value = false;
}

function onTrackClick(e: MouseEvent) {
  if (props.disabled || !slider.value) return;
  const rect = slider.value.getBoundingClientRect();
  const clickRatio = (e.clientX - rect.left) / rect.width;
  let clickedValue = Math.round((clickRatio * 100) / props.step) * props.step;
  clickedValue = Math.max(0, Math.min(100, clickedValue));

  localValue.value = clickedValue;
  emit('update:modelValue', clickedValue);

  triggerLabel();
}
</script>

<style scoped lang="scss">
$block: 'ui-indicator';

.#{$block} {
  max-width: 140px;
  width: 100%;
  user-select: none;

  @include small-desktop {
    max-width: 240px;
  }

  &__track {
    position: relative;
    height: 4px;
    background-color: color(low-grey);
    cursor: pointer;
    border-radius: 100px;
  }

  &__range {
    position: absolute;
    height: 100%;
    background-color: color(amethyst-purple);
    border-radius: 3px;
  }

  &__thumb {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    background-color: color(white);
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  &__label {
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    background-color: color(amethyst-purple);
    color: color(white);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
    padding: 2px 6px;
    border-radius: 6px;
    white-space: nowrap;

    &::before {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 5px 5px 0 5px;
      border-style: solid;
      border-color: color(amethyst-purple) transparent transparent transparent;
    }
  }

  &.disabled {
    pointer-events: none;

    .#{$block}__label {
      background-color: color(low-violet);

      &::before {
        border-color: color(low-violet) transparent transparent transparent;
      }
    }

    .#{$block}__range {
      background-color: color(low-violet);
    }
  }

  &__drag-overlay {
    position: absolute;
    inset: 0;
    z-index: 30;
    cursor: grabbing;
  }
}
</style>
