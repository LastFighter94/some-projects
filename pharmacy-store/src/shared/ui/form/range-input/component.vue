<script setup>
import { ref, onMounted, defineProps, defineEmits } from 'vue';
import noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';
import { FormInput } from '@/shared/ui/form/input';
import { FormRangeEvents } from '@/shared/ui/form/range-input/model.ts';
import { useStyle } from '@/shared/lib/style.ts';

const props = defineProps({
  // стартовое нижнее значение //
  startFrom: {
    type: [String, Number],
    default: 20,
  },
  // стартовое верхнее значение //
  startTo: {
    type: [String, Number],
    default: 80,
  },
  // минимальное значение
  min: {
    type: [String, Number],
    default: 0,
  },
  // максимальное значение
  max: {
    type: [String, Number],
    default: 100,
  },
  // placeholder для поля нижнего значения
  placeholderFrom: {
    type: String,
    default: '',
  },
  // placeholder для поля верхнего значения
  placeholderTo: {
    type: String,
    default: '',
  },
});

const emit = defineEmits([
  FormRangeEvents.updateValueFrom,
  FormRangeEvents.updateValueTo,
  FormRangeEvents.changeRangeStart,
  FormRangeEvents.changeRangeEnd,
]);

const sliderContainer = ref(null);
const slider = ref(null);

function updateStartFrom(event) {
  const value = event.target.value;
  const numValue = value ? parseFloat(value) : 0;

  if (numValue < props.min || numValue > props.max) return;

  emit(FormRangeEvents.updateValueFrom, value);
  slider.value.set([value, props.startTo]);
}
function updateStartTo(event) {
  const value = event.target.value;
  const numValue = value ? parseFloat(value) : 0;

  if (numValue < props.min || numValue > props.max) return;

  emit(FormRangeEvents.updateValueTo, value);
  slider.value.set([props.startFrom, value]);
}
function changeStartFrom(event) {
  emit(FormRangeEvents.changeRangeStart, event.target.value);

  if (Number(event.target.value) !== props.startFrom) {
    event.target.value = props.startFrom;
  }
}
function changeStartTo(event) {
  emit(FormRangeEvents.changeRangeEnd, event.target.value);

  if (Number(event.target.value) !== props.startTo) {
    event.target.value = props.startTo;
  }
}

function onSliderUpdate(values) {
  emit(FormRangeEvents.updateValueFrom, Math.round(parseFloat(values[0])));
  emit(FormRangeEvents.updateValueTo, Math.round(parseFloat(values[1])));
}
function onSliderChange(values, index, numValues) {
  emit(
    index === 0
      ? FormRangeEvents.changeRangeStart
      : FormRangeEvents.changeRangeEnd,
    Math.round(numValues[index]),
  );
}

watch(
  () => [props.max, props.min],
  ([newMax, newMin]) => {
    if (
      newMax !== slider.value.options.range.max ||
      newMin !== slider.value.options.range.min
    ) {
      slider.value.updateOptions({
        range: {
          min: props.min,
          max: props.max,
        },
      });

      onSliderUpdate([
        slider.value.options.range.min.toString(),
        slider.value.options.range.max.toString(),
      ]);
    }
  },
);

onMounted(() => {
  slider.value = noUiSlider.create(sliderContainer.value, {
    start: [props.startFrom, props.startTo],
    connect: true,
    range: {
      min: props.min,
      max: props.max,
    },
  });

  slider.value.on('update', onSliderUpdate);
  slider.value.on('change', onSliderChange);

  slider.value.set([props.min, props.max]);
});

onUnmounted(() => {
  slider.value.off('update', onSliderUpdate);
  slider.value.off('change', onSliderChange);
});

const { b } = useStyle('form-input-range');
</script>

<template>
  <div :class="b(true)">
    <div :class="b('inputs')">
      <FormInput
        :value="startFrom"
        type="number"
        :placeholder="placeholderFrom"
        :show-icon-clear="false"
        :is-flat-right="false"
        :is-flat-bottom="false"
        @input="updateStartFrom"
        @change="changeStartFrom"
      />
      <FormInput
        :value="startTo"
        type="number"
        :placeholder="placeholderTo"
        :show-icon-clear="false"
        :is-flat-right="false"
        :is-flat-bottom="false"
        @input="updateStartTo"
        @change="changeStartTo"
      />
    </div>
    <div ref="sliderContainer" :class="b('slider')" />
  </div>
</template>

<style scoped lang="scss">
$block: 'form-input-range';
.#{$block} {
  &__slider {
    margin: 24px 0;
    height: 0 !important;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__inputs {
    display: flex;
    justify-content: space-between;
    column-gap: 10px;
  }

  :deep(.noUi-target) {
    height: 4px;
  }

  :deep(.noUi-connect) {
    background: none;
  }

  :deep(.noUi-handle::before),
  :deep(.noUi-handle::after) {
    content: none;
  }

  :deep(.slider-styled .noUi-handle .noUi-touch-area) {
    border: 1px solid transparent;
    position: absolute;
    top: -10px;
    left: -10px;
    right: -10px;
    bottom: -10px;
    width: auto;
    height: auto;
  }

  :deep(#slider-round) {
    height: 10px;
  }

  :deep(#slider-round .noUi-handle) {
    height: 18px;
    width: 18px;
    top: -5px;
    right: -9px; /* half the width */
    border-radius: 9px;
  }

  :deep(.noUi-touch-area) {
    border-radius: 20px;
    background: color(primary);
    height: 16px;
    width: 16px;
  }

  :deep(.noUi-handle) {
    border-radius: 20px;
    background: color(primary);
    height: 12px;
    width: 12px;
    right: 0;
    border: 0;
    top: -7px;
    opacity: 1;
    transition: background-color 0.3s;
  }

  :deep(.noUi-handle:before) {
    transition: background-color 0.3s;
  }

  //:deep(.noUi-active) {
  //  background: rgba(var(--color-shamrock), 0.4);
  //  z-index: -4;
  //  height: 48px;
  //  width: 48px;
  //  position: absolute;
  //  top: -23px;
  //  display: flex;
  //  align-items: center;
  //  justify-content: center;
  //  right: -20px;
  //  border-radius: 24px;
  //  border: 0;
  //  box-shadow: none;
  //}
}
.#{$block}--theme--gz {
  .#{$block} {
    &__slider {
      margin-bottom: 24px;
      border: 0;
      height: 4px;
      display: none;
    }
  }
}
</style>
