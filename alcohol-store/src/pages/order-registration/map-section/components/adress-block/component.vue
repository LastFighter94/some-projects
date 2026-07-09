<template>
  <div :class="b('shop-about-block-address')">
    <span :class="b('secondary-text', { little: props.little })"
      >ул. Симонова, д. 256, лит. А</span
    >
    <div :class="b('shop-about-block-metro')">
      <img src="@/assets/images/metro.png" alt="card" width="16px" />
      &nbsp; &nbsp;
      <span :class="b('secondary-text', { little: props.little })"
        >Воронцовская</span
      >
      &nbsp; &nbsp;
      <SvgIcon name="go" :width="'16px'" :height="'16px'" />
      <span :class="b('secondary-text')">6 мин.</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('order-register-address-block');

const props = defineProps<{
  modalDesktop?: boolean;
  little?: boolean;
}>();
</script>

<style scoped lang="scss">
$block: 'order-register-address-block';

.#{$block} {
  &__shop-about-block-address {
    display: flex;
    flex-direction: column;
  }

  &__shop-about-block-metro {
    display: flex;
    align-items: center;
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */

    &--big {
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */
    }
  }

  &__secondary-text {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--little {
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }
  }
}
</style>
