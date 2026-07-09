<template>
  <CategoryContentViewDesktop :class="b('desktop')" />
  <CategoryContentViewMobile :class="b('mobile')" />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { CategoryContentViewDesktop } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/category-content-view/desktop';
import { CategoryContentViewMobile } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/category-content-view/mobile';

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
