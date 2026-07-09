<template>
  <div :class="b()">
    <UiSkeleton height="156px" />
    <div :class="b('list')">
      <UiSkeleton width="80px" height="19px" />
      <UiSkeleton width="50px" height="19px" />
      <UiSkeleton height="45px" />
      <UiSkeleton max-width="170px" height="18px" margin-top="32px" />
      <UiSkeleton max-width="214px" height="18px" />
    </div>
    <UiSkeleton max-width="100px" height="29px" />
    <UiSkeleton height="44px" margin-top="10px" :class="b('button')" />
  </div>
</template>

<script setup lang="ts">
import { UiSkeleton } from '~/shared/ui/skeleton';
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('skeleton-product-card-grid');
</script>

<style scoped lang="scss">
$block: skeleton-product-card-grid;

.#{$block} {
  padding: 10px;

  @include tablet {
    padding: 20px;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 16px 0 20px;
  }

  &__button {
    border-radius: 40px;
  }
}
</style>
