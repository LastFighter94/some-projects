<template>
  <div :class="b()">
    <div :class="b('head-text')">
      Адреса магазинов в
      <span :class="b('head-text', { 'amethyst-purple': true })">
        г. {{ props.city }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const props = defineProps<{
  city: string;
}>();

const { b } = useStyle('head-section');
</script>

<style scoped lang="scss">
$block: 'head-section';

.#{$block} {
  font-family: Manrope, serif;
  margin-top: 32px;
  margin-bottom: 20px;

  &__head-text {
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

    &--amethyst-purple {
      color: color('amethyst-purple');
    }
  }
}
</style>
