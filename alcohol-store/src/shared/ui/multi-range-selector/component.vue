<template>
  <div :class="b()">
    <div :class="b('track')">
      <div :class="b('range')" :style="{ width: `${rangeWidth}%` }" />

      <div
        v-for="(point, index) in points"
        :key="index"
        :class="[b('thumb'), { 'inactive-thumb': isThumbInactive(index) }]"
        :style="{ left: `${point.value}%` }"
      >
        <div
          v-if="point.percent >= 0"
          :class="[b('percent'), { inactive: isThumbInactive(index) }]"
        >
          {{ point.percent }} %
        </div>
        <div
          v-if="point.price >= 0"
          :class="[b('price'), { inactive: isThumbInactive(index) }]"
        >
          {{ point.price }} ₽
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { RangeSelectorType } from '~/shared/ui/multi-range-selector/model';
import { useStyle } from '@/shared/lib/style';

const props = withDefaults(
  defineProps<{
    modelValue: RangeSelectorType;
  }>(),
  {
    modelValue: 0,
  },
);

defineEmits<{
  (event: 'update:modelValue', value: RangeSelectorType): void;
}>();

const points = [
  {
    value: 0,
    percent: 0,
    price: 0,
  },
  {
    value: 33,
    percent: 3,
    price: 15000,
  },
  {
    value: 66,
    percent: 5,
    price: 70000,
  },
  {
    value: 100,
    percent: 7,
    price: 500000,
  },
];

const rangeWidth = computed(() => points[props.modelValue]?.value ?? 0);

function isThumbInactive(index: number): boolean {
  return index > props.modelValue;
}

const { b } = useStyle('ui-multi-range-selector');
</script>

<style scoped lang="scss">
$block: 'ui-multi-range-selector';

.#{$block} {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: 8px;

  @include small-desktop {
    max-width: 647px;
  }

  &__track {
    position: relative;
    height: 4px;
    background-color: color(low-violet);
    border-radius: 3px;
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
    width: 8px;
    height: 8px;
    border-radius: 50%;
    pointer-events: none;
    background-color: color(amethyst-purple);

    &.inactive-thumb {
      background-color: color(low-violet);
    }
  }

  &__percent,
  &__price {
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;

    &.inactive {
      color: color(dark-grey);
    }

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__percent {
    width: max-content;
    border-radius: 40px;
    padding: 4px 9px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: color(white-tab);
    position: absolute;
    z-index: 10;
    top: 15px;

    @include small-desktop {
      padding: 6px 16px;
    }

    &:last-child {
      right: -100px;
    }
  }

  &__price {
    width: max-content;
    position: relative;
    top: -20px;

    @include small-desktop {
      top: -30px;
    }
  }

  &__thumb {
    &:nth-child(3) {
      .#{$block}__percent,
      .#{$block}__price {
        left: -15px;
        @include small-desktop {
          left: -25px;
        }
      }
    }

    &:nth-child(4) {
      .#{$block}__percent {
        left: -15px;

        @include small-desktop {
          left: -25px;
        }
      }

      .#{$block}__price {
        left: -20px;

        @include small-desktop {
          left: -25px;
        }
      }
    }

    &:last-child {
      .#{$block}__price {
        left: -48px;

        @include small-desktop {
          left: -66px;
        }
      }
      .#{$block}__percent {
        left: -30px;

        @include small-desktop {
          left: -50px;
        }
      }
    }
  }
}
</style>
