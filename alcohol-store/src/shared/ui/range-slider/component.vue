<template>
  <div ref="slider" :class="b(true)" @click="onTrackClick">
    <div :class="b('track')">
      <div :class="b('range')" :style="rangeStyle" />
      <div
        :class="b('thumb')"
        :style="leftThumbStyle"
        @mousedown.prevent="onStartDragMouse('from')"
        @touchstart.prevent="onStartDragTouch('from')"
      />
      <div
        :class="b('thumb')"
        :style="rightThumbStyle"
        @mousedown.prevent="onStartDragMouse('to')"
        @touchstart.prevent="onStartDragTouch('to')"
      />
    </div>
    <div :class="b('values')" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useStyle } from '@/shared/lib/style';
import type { RangeSliderProps, RangeSliderEmit } from './model';

const props = withDefaults(defineProps<RangeSliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
});

const emit = defineEmits<RangeSliderEmit>();
const { b } = useStyle('ui-range-slider');

const localFrom = ref(props.modelValueFrom);
const localTo = ref(props.modelValueTo);

watch(
  () => props.modelValueFrom,
  (val) => {
    localFrom.value = val;
  },
);

watch(
  () => props.modelValueTo,
  (val) => {
    localTo.value = val;
  },
);

const slider = ref<HTMLElement | null>(null);

function percent(value: number) {
  return ((value - props.min) / (props.max - props.min)) * 100;
}

const rangeStyle = computed(() => ({
  left: `${percent(localFrom.value)}%`,
  width: `${percent(localTo.value) - percent(localFrom.value)}%`,
}));

const leftThumbStyle = computed(() => ({
  left: `${percent(localFrom.value) + 4}%`,
}));

const rightThumbStyle = computed(() => ({
  left: `${percent(localTo.value)}%`,
}));

let activeThumb: 'from' | 'to' | null = null;

function onStartDragMouse(thumb: 'from' | 'to') {
  activeThumb = thumb;
  window.addEventListener('mousemove', onDragMouse);
  window.addEventListener('mouseup', stopDragMouse);
}

function onDragMouse(e: MouseEvent) {
  handleDrag(e.clientX);
}

function stopDragMouse() {
  activeThumb = null;
  window.removeEventListener('mousemove', onDragMouse);
  window.removeEventListener('mouseup', stopDragMouse);
}

function onStartDragTouch(thumb: 'from' | 'to') {
  activeThumb = thumb;
  window.addEventListener('touchmove', onDragTouch, { passive: false });
  window.addEventListener('touchend', stopDragTouch);
}

function onDragTouch(e: TouchEvent) {
  if (e.touches.length > 0) {
    handleDrag(e.touches[0].clientX);
  }
}

function stopDragTouch() {
  activeThumb = null;
  window.removeEventListener('touchmove', onDragTouch);
  window.removeEventListener('touchend', stopDragTouch);
}

function handleDrag(clientX: number) {
  if (!slider.value || !activeThumb) return;

  const rect = slider.value.getBoundingClientRect();
  const ratio = (clientX - rect.left) / rect.width;
  let newValue =
    Math.round((props.min + ratio * (props.max - props.min)) / props.step) *
    props.step;
  newValue = Math.min(Math.max(newValue, props.min), props.max);

  if (activeThumb === 'from') {
    if (newValue >= localTo.value) return;
    localFrom.value = newValue;
    emit('update:modelValueFrom', newValue);
  } else {
    if (newValue <= localFrom.value) return;
    localTo.value = newValue;
    emit('update:modelValueTo', newValue);
  }
}

function onTrackClick(e: MouseEvent) {
  if (!slider.value) return;

  const rect = slider.value.getBoundingClientRect();
  const clickRatio = (e.clientX - rect.left) / rect.width;
  const clickedValue =
    Math.round(
      (props.min + clickRatio * (props.max - props.min)) / props.step,
    ) * props.step;

  const distFrom = Math.abs(clickedValue - localFrom.value);
  const distTo = Math.abs(clickedValue - localTo.value);

  if (distFrom < distTo) {
    if (clickedValue >= localTo.value) return;
    localFrom.value = clickedValue;
    emit('update:modelValueFrom', clickedValue);
  } else {
    if (clickedValue <= localFrom.value) return;
    localTo.value = clickedValue;
    emit('update:modelValueTo', clickedValue);
  }
}
</script>

<style scoped lang="scss">
$block: 'ui-range-slider';

.#{$block} {
  max-width: 300px;
  width: 100%;
  padding: 16px 0;
  user-select: none;

  @include small-desktop {
    max-width: 343px;
  }

  &__track {
    position: relative;
    height: 2px;
    background-color: color(grey-line);
    cursor: pointer;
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
    width: 18px;
    height: 18px;
    background-color: color(amethyst-purple);
    border: none;
    border-radius: 50%;
    cursor: pointer;
  }

  &__values {
    display: flex;
    justify-content: space-between;
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: color(soft-black);
  }
}
</style>
