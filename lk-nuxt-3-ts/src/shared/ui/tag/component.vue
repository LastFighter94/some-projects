<template>
  <div :class="b('tag', { color })">
    <SvgIcon v-if="icon" :name="icon" :width="'12px'" :height="'12px'" />

    {{ text }}
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { TagTypes } from './model';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

defineProps({
  text: {
    type: String,
    default: '',
  },
  color: {
    type: String as PropType<TagTypes>,
    default: TagTypes.white,
  },
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
});

const { b } = useStyle('ui-button');
</script>

<style lang="scss" scoped>
$block: ui-button;

.#{$block} {
  &__tag {
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
    border-radius: 20px;
    padding: 4px 12px;
    height: 24px;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: 4px;

    &--color--orange {
      background-color: color('accent-error-disabled');
      color: color('bg-secondary-default');
    }

    &--color--blue {
      background-color: color('border-interactive-default');
      color: color('white');
    }

    &--color--grey {
      background-color: color('bg-neutral-muted');
      color: color('bg-secondary-default');
    }

    &--color--green {
      background-color: color('bg-accent-success-default');
      color: color('white');
    }

    &--color--red {
      background-color: color('border-accent-error-default');
      color: color('white');
    }

    &--color--white {
      background-color: color('white');
      border: 1px solid color('bg-neutral-muted');
      color: color('bg-secondary-default');
    }
  }
}
</style>
