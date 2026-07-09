<template>
  <div :class="b()">
    <h1 :class="b('main-text')">
      {{ mainText }}
    </h1>
    <p :class="b('sub-text')">
      {{ subText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.js';

const { mainText, subText } = defineProps<{
  mainText: string;
  subText: string;
}>();

const { b } = useStyle('catalog-device-block-title');
</script>

<style scoped lang="scss">
$block: 'catalog-device-block-title';

.#{$block} {
  display: flex;
  gap: 4px;
  flex-direction: column;

  &__main-text {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    word-break: break-word;
  }

  &__sub-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }
}
</style>
