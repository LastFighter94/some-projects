<template>
  <div :class="b()">
    <p :class="b('title')">Шампань</p>
    <p :class="b('select-alcohol')">
      <span :class="b('purple-text')">Рецепты коктейлей</span>
      • 23 июля 2024
    </p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('drink-page-head');
</script>

<style scoped lang="scss">
$block: 'drink-page-head';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__select-alcohol,
  &__purple-text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 16px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__purple-text {
    color: color(amethyst-purple);
    cursor: pointer;
  }
}
</style>
