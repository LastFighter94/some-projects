<template>
  <div
    :class="b({ color })"
    :style="{
      '--width': props.width ?? '100%',
    }"
  >
    <SvgIcon :name="'svgInfo'" />
    <span :class="b('text')">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { NoteColors } from './model';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
// на случай если нужны будут разные иконки
// import { SvgIcons } from '~/shared/ui/svg/model.ts';

const props = defineProps({
  text: {
    type: String,
    default: '',
  },
  width: {
    type: String,
    default: '',
  },
  color: {
    type: String as PropType<NoteColors>,
    default: NoteColors.Success,
  },
  // на случай если нужны будут разные иконки
  // icon: {
  //   type: String as PropType<keyof typeof SvgIcons>,
  //   default: undefined,
  // },
});

const { b } = useStyle('ui-button');
</script>

<style lang="scss" scoped>
$block: ui-button;

.#{$block} {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 24px;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
  letter-spacing: 0.12px;

  &--color--success {
    border: 1px solid color('bg-accent-success-soft');
    background-color: color('bg-accent-success-subtle');
    color: color(bg-accent-success-default);
  }

  &--color--grey {
    border: 1px solid color('bg-neutral-subtle');
    background-color: color('bg-neutral-subtle');
    color: color(base-secondary);
  }

  &--color--orange {
    border: 1px solid color('bg-accent-orange-soft');
    background-color: color('bg-accent-orange-soft');
    color: color(orange-strong);
  }

  &__text {
    color: color('base-color');
    width: 100%;
    display: flex;
    align-items: center;
  }
}
</style>
