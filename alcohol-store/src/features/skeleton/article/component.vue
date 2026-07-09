<template>
  <div :class="b()">
    <UiSkeleton :class="b('image-wrapper')" />
    <div>
      <UiSkeleton height="50px" />
      <UiSkeleton height="40px" margin-top="6px" />
      <UiSkeleton height="18px" margin-top="8px" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiSkeleton } from '~/shared/ui/skeleton';
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('skeleton-article-card');
</script>

<style scoped lang="scss">
$block: 'skeleton-article-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  width: 100%;
  max-width: 400px;
  height: 100%;

  @include small-tablet {
    width: 400px;
  }

  @include small-desktop {
    gap: 16px;
    width: 440px;
  }

  @include desktop {
    max-width: 440px;
  }

  &__image-wrapper {
    height: 200px;
    border-radius: 16px;
    overflow: hidden;

    @include small-desktop {
      height: 264px;
    }
  }
}
</style>
