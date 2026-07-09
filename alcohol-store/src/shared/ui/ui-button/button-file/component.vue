<template>
  <div :class="b(true, { noBorder: true })">
    <div :class="b('flex-block')">
      <div :class="b('flex-block-left')">
        <SvgIcon
          :name="'almostLoaded'"
          :class="invisible ? b({ invisible: true }) : ''"
        />

        <section :class="b('section-text')">
          <span :class="b('section-text', { amethystPurple: true })">
            {{ name }}&nbsp;
          </span>
          <span>{{ size }}</span>
        </section>
      </div>

      <SvgIcon :name="'cancel'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { ButtonFileProps } from '~/shared/ui/ui-button/button-file/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps<ButtonFileProps>();

const { b } = useStyle('button-file-info');

const invisible = false;
</script>

<style lang="scss" scoped>
$block: button-file-info;

.#{$block} {
  display: flex;
  width: 303px;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border-radius: 16px;
  border: 1px dashed color('amethyst-purple');
  background: color('soft-violet');
  color: color('dark-grey');
  padding: 16px;
  font-family: Manrope, sans-serif;

  &--invisible {
    display: none;
  }

  &--noBorder {
    border: 0;
  }

  @include tablet {
    width: 452px;
    padding: 16px 24px;
  }

  &__flex-block {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    align-self: stretch;
  }

  &__flex-block-left {
    display: flex;
    flex-direction: row;
    gap: 16px;
  }

  &__section-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%;
    display: flex;
    flex-direction: column;

    @include tablet {
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 22.4px */
      flex-direction: row;
    }

    &--amethystPurple {
      color: color('amethyst-purple');
    }
  }
}
</style>
