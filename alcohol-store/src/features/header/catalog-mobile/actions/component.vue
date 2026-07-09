<template>
  <div :class="b()">
    <NuxtLink to="/" :class="b('link')">Корзина</NuxtLink>
    <NuxtLink to="/" :class="b('link')">Избранное</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('header-catalog-actions');
</script>

<style scoped lang="scss">
$block: 'header-catalog-actions';

.#{$block} {
  display: flex;
  flex-direction: column;
  background-color: color(light-grey);
  border-radius: 12px;
  margin-top: 10px;
  padding: 0 14px;

  @include small-desktop {
    display: none;
  }

  &__link {
    padding: 12px 0;
    border-bottom: 1px solid color(low-grey);
    text-decoration: none;
    color: color(text-pr);
    font-weight: 500;
    font-size: 16px;
    line-height: 140%;
    &:last-child {
      border-bottom: none;
    }
  }
}
</style>
