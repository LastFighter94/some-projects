<template>
  <div :class="b({ withFilters: true })">
    <CategoryProductsViewTabs />

    <div :class="b('sort-and-filters')">
      <ButtonSort
        :is-active="!!catalogFiltersStore.getSortVal"
        @click="
          () => {
            catalogFiltersStore.setIsShowMobilePopupOptions(true);
            catalogFiltersStore.setMobilePopupOptions(sortCategoryOptions);
            catalogFiltersStore.setMobilePopupOptionsName('Категории');
          }
        "
      />

      <ButtonFilter
        :is-active="
          Object.keys(catalogFiltersStore.getSelectedFacets).length !== 0
        "
        @click="catalogFiltersStore.setIsDisplayMobileFilters(true)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ButtonSort } from '~/shared/ui/ui-button/button-sort';
import { ButtonFilter } from '~/shared/ui/ui-button/button-filter';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { sortCategoryOptions } from '~/pages/product-catalog-category/models.ts';
import { CategoryProductsViewTabs } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/view-tabs';

const catalogFiltersStore = useCatalogFiltersStore();

const { b } = useStyle('category-content-view-mobile');
</script>

<style scoped lang="scss">
$block: 'category-content-view-mobile';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 28px;

  &--withFilters {
    margin-bottom: 0;
  }

  &__sort-and-filters {
    display: flex;
    align-items: center;
    height: 100%;
    gap: 4px;

    > div {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }
}
</style>
