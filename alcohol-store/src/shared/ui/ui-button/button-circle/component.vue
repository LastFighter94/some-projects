<template>
  <button v-bind="attrs" :class="b(true, { btnSize })" type="button">
    <SvgIcon v-if="!!icon" :name="icon" :style="rotateStyle" />
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import {
  RotateDegrees,
  BtnCircleSizes,
} from '~/shared/ui/ui-button/button-circle/model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const attrs = useAttrs();

const props = defineProps({
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
  btnSize: {
    type: String as PropType<BtnCircleSizes>,
    default: BtnCircleSizes.Usual,
  },
  rotateDegree: {
    type: String as PropType<RotateDegrees>,
    default: RotateDegrees.Deg0,
  },
});

const { b } = useStyle('button-circle');

// Стиль поворота для иконки
const rotateStyle = computed(() => `transform: rotate(${props.rotateDegree});`);
</script>

<style lang="scss" scoped>
$block: button-circle;

.#{$block} {
  display: flex;
  width: 50px;
  height: 50px;
  padding: 13px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  background-color: color('ghost-lavender');
  border-radius: 32px;
  border: 0;

  &--btnSize--usual {
    width: 50px;
    height: 50px;
  }

  &--btnSize--small {
    width: 40px;
    height: 40px;
  }

  &--btnSize--usual,
  &--btnSize--small {
    @include hover {
      background-color: color('ice-moon');
    }
  }
}
</style>
