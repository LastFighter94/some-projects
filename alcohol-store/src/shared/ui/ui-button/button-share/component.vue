<template>
  <button :class="[b(true), `button-share--${variant}`]" type="button">
    <template v-if="withIcon">
      <SvgIcon name="share" :class="b('desktopView')" />
      <SvgIcon name="shareLittle" :class="b('mobileView')" />
    </template>
    Поделиться
  </button>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { ButtonShareTypes } from '~/shared/ui/ui-button/button-share/model';
import { SvgIcon } from '~/shared/ui/svg';

withDefaults(
  defineProps<{
    withIcon?: boolean;
    variant?: ButtonShareTypes;
  }>(),
  {
    withIcon: false,
    variant: 'default',
  },
);

const { b } = useStyle('button-share');
</script>

<style lang="scss" scoped>
$block: button-share;

.#{$block} {
  display: inline-flex;
  padding: 7px 12px;
  align-items: flex-start;
  gap: 5px;
  border-radius: 8px;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 130%; /* 22.4px */
  border: none;
  -webkit-appearance: none;
  transition: background-color 0.25s;
  background-color: color('ghost-lavender');
  font-family: Manrope, sans-serif;
  color: color('amethyst-purple');

  &__desktopView {
    display: none;
  }

  @include tablet {
    padding: 8px 12px;
    font-size: 16px;
    line-height: 140%; /* 18.2px */
    gap: 10px;

    &__mobileView {
      display: none;
    }

    &__desktopView {
      display: block;
    }
  }

  @include hover {
    background-color: color('ice-moon');
  }
}

.#{$block}--primary {
  padding: 8px 12px;
  height: max-content;
  gap: 4px;

  @include small-desktop {
    padding: 7px 12px;
  }
}
</style>
