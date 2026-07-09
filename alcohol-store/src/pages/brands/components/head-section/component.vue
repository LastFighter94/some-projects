<template>
  <div :class="b()">
    <div :class="b('catalog-name')">
      <h2>{{ categoryName }}</h2>
      <span v-if="brandsCount">{{ brandsCount }} брендов</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('head-section-brands');

defineProps<{
  categoryName: string;
  brandsCount: null | number;
}>();
</script>

<style scoped lang="scss">
$block: 'head-section-brands';

.#{$block} {
  font-family: Manrope, serif;

  &__catalog-name {
    display: flex;
    margin-top: 32px;
    margin-bottom: 20px;

    > h2 {
      color: color('text-pr');
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */

      @include tablet {
        font-size: 40px;
        font-style: normal;
        font-weight: 700;
        line-height: 130%; /* 46.8px */
      }
    }
    > span {
      color: color('dark-grey');
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }
  }
}
</style>
