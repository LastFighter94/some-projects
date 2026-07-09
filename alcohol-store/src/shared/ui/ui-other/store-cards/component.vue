<template>
  <div :class="b(true)">
    <div :class="b('top')">
      Магазин
      <div :class="b('icons-div')">
        <SvgIcon
          name="edit"
          :width="isDesktop ? '24px' : '20px'"
          :height="isDesktop ? '24px' : '20px'"
        />
        <SvgIcon
          name="delete"
          :width="isDesktop ? '24px' : '20px'"
          :height="isDesktop ? '24px' : '20px'"
        />
      </div>
    </div>
    <div :class="b('bottom')">г. Москва, ш.Энтузиастов, 11А, Фанагория</div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('store-cards');

const { isDesktop } = useDevice();
</script>

<style lang="scss">
$block: 'store-cards';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  border-radius: 16px;
  background: color('light-grey');
  width: 343px;
  padding: 20px;

  @include tablet {
    width: 544px;
    padding: 24px;
  }

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    font-family: Manrope, serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 21.6px */
    color: color('text-pr');

    @include tablet {
      font-size: 20px;
      line-height: 130%; /* 26px */
    }
  }

  &__bottom {
    color: color('dark-grey');
    /* Mobile/Medium_14 130% */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');

    @include tablet {
      font-size: 16px;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;
    }
  }

  &__icons-div {
    display: flex;
    align-items: center;
    gap: 16px;
    color: color('amethyst-purple');
  }
}
</style>
