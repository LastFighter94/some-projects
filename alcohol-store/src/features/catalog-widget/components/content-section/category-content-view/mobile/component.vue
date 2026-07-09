<template>
  <div :class="b({ withFilters: true })">
    <CategoryProductsViewTabs />

    <div :class="b('sort-and-filters')">
      <ButtonSort :is-active="hasSort" @click="openMobileSortPopup()" />

      <ButtonFilter
        :is-active="!!catalogWidgetStore.selectedFacetsToDisplay.length"
        @click="catalogWidgetStore.setShowMobileFilterPopup(true)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { ButtonSort } from '~/shared/ui/ui-button/button-sort';
import { ButtonFilter } from '~/shared/ui/ui-button/button-filter';
import { sortCategoryOptions } from '~/pages/product-catalog-category/models.ts';
import CategoryProductsViewTabs from '../components/view-tabs/component.vue';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';

const route = useRoute();

const catalogWidgetStore = useCatalogWidgetStore();

const { b } = useStyle('category-content-view-mobile');

const hasSort = computed<boolean>(
  () => !!(route.query.sort || 'desc' in route.query),
);

function openMobileSortPopup() {
  catalogWidgetStore.setMobileOptionsPopup({
    show: true,
    params: { name: 'Категории', options: sortCategoryOptions },
  });
}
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
