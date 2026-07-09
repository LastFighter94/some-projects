<template>
  <div
    :class="b()"
    :style="{
      '--margin-bottom-desktop': marginBottomDesktopSize ?? '16px',
      '--margin-bottom-mobile': marginBottomMobileSize ?? '12px',
    }"
  >
    <h1>{{ name }}</h1>
    <p v-if="description">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('page-header-section');

defineProps<{
  name: string;
  description?: string;
  marginBottomDesktopSize?: string;
  marginBottomMobileSize?: string;
}>();
</script>

<style scoped lang="scss">
$block: 'page-header-section';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: var(--margin-bottom-mobile);

  @include tablet {
    margin-bottom: var(--margin-bottom-desktop);
  }

  > h1 {
    font-family: 'HeadingNow', sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 28.8px */
    letter-spacing: -0.2px;
    color: color('base-color');

    @include tablet {
      font-size: 24px;
    }
  }

  > p {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }
}
</style>
