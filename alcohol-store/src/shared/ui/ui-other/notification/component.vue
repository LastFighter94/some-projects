<template>
  <div :class="b(true)">
    <SvgIcon
      name="info"
      :width="isDesktop ? '20px' : '16px'"
      :height="isDesktop ? '20px' : '16px'"
    />
    <p>{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps<{
  text: string;
}>();

const { isDesktop } = useDevice();

const { b } = useStyle('ui-notification');
</script>

<style lang="scss" scoped>
$block: ui-notification;

.#{$block} {
  display: flex;
  width: 100%;
  padding: 14px 16px;
  align-items: flex-start;
  gap: 10px;
  border-radius: 16px;
  background: color('ghost-lavender');
  color: color('amethyst-purple');
  /* Mobile/Medium_14 140% */
  font-family: Manrope, serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */

  @include tablet {
    display: flex;
    padding: 16px;
    /* Desktop/Body_Medium_16 */
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
  }

  @include hover {
    font-weight: 600;
  }
}
</style>
