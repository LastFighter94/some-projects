<template>
  <div :class="b(true)">
    <div :class="bodyClass">
      <SvgIcon
        v-if="!!icon && iconPosition === IconPositions.Left"
        :name="icon"
        :style="rotateStyle"
      />

      {{ name }}

      <SvgIcon
        v-if="!!icon && iconPosition === IconPositions.Right"
        :name="icon"
        :style="rotateStyle"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import {
  IconPositions,
  RotateDegrees,
  TextSizes,
} from '~/shared/ui/ui-button/button-link/model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const props = defineProps({
  name: {
    type: String,
    default: 'Link text',
  },
  iconPosition: {
    type: String as PropType<IconPositions>,
    default: IconPositions.Right,
  },
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
  textSize: {
    type: String as PropType<TextSizes>,
    default: TextSizes.Usual,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  rotateDegree: {
    type: String as PropType<RotateDegrees>,
    default: RotateDegrees.Deg0,
  },
});

const { b } = useStyle('button-link');

// Класс для контейнера body с учетом disabled и textSize
const bodyClass = computed(() =>
  props.disabled ? b({ disabled: true }) : b({ textSize: props.textSize }),
);

// Стиль поворота для иконки
const rotateStyle = computed(() => `transform: rotate(${props.rotateDegree});`);
</script>

<style lang="scss" scoped>
$block: button-link;

.#{$block} {
  display: inline-flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;

  &--disabled {
    color: color('lavender-mist');
  }

  &--textSize--usual,
  &--textSize--small,
  &--disabled {
    font-style: normal;
    font-weight: 600;
  }

  &--textSize--usual,
  &--textSize--small {
    color: color('amethyst-purple');
  }

  &--textSize--usual,
  &--textSize--small {
    @include hover {
      color: color('bluebell');
    }
  }

  &--textSize--usual {
    font-size: 16px;
    line-height: 140%; /* 22.4px */
  }

  &--textSize--small {
    font-size: 14px;
    line-height: 130%; /* 18.2px */
  }
}
</style>
