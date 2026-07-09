<template>
  <button :class="b(true, { selected })" type="button">
    <SvgIcon :name="reactionSvg" />
    {{ count }}
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ButtonReactionTypes } from './model';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps({
  count: {
    type: Number,
    default: 1,
  },
  reactionSvg: {
    type: String as PropType<ButtonReactionTypes>,
    default: ButtonReactionTypes.Like,
  },
  selected: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('button-reaction');
</script>

<style lang="scss" scoped>
$block: button-reaction;

.#{$block} {
  display: inline-flex;
  padding: 4px 8px;
  align-items: center;
  gap: 4px;
  border-radius: 8px;
  border: 1px solid color('amethyst-purple');
  color: color('amethyst-purple');
  background-color: color('white');

  @include hover {
    color: color('bluebell');
    border-color: color('amethyst-purple');
  }

  &--selected {
    background-color: color('amethyst-purple');
    color: color('white');

    @include hover {
      background-color: color('amethyst-purple');
      color: color('white');
      border-color: color('amethyst-purple');
    }
  }
}
</style>
