<template>
  <CategoryContentViewDesktop :class="b('desktop')" />
  <CategoryContentViewMobile :class="b('mobile')" />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import CategoryContentViewDesktop from './desktop/component.vue';
import CategoryContentViewMobile from './mobile/component.vue';

const { b } = useStyle('category-content-view-block');
</script>

<style scoped lang="scss">
$block: 'category-content-view-block';

.#{$block} {
  &__desktop {
    display: none !important;

    @include small-desktop {
      display: flex !important;
      margin-bottom: 20px;
      align-items: baseline;
    }
  }

  &__mobile {
    display: flex !important;

    @include small-desktop {
      display: none !important;
    }
  }
}
</style>
