<template>
  <div :class="b({ withFilters: true })">
    <div :class="b('chosen-filters')">
      <SelectedFilterChip
        v-for="(
          item, index
        ) in catalogFiltersStore.getSelectedFilterChipArrValue"
        :key="index"
        :label="item.label"
        :clear="true"
        :count="
          catalogFiltersStore.getSelectedFacets[item.filterType][item.code]
            ?.length ?? ''
        "
        :values="item.values"
        :filter-type="item.filterType"
        :code="item.code"
      />
      <UiFilter
        v-if="catalogFiltersStore.getSelectedFilterChipArrValue.length"
        :label="'Сбросить все'"
        @click="catalogFiltersStore.setSelectedFacetsToDefault()"
      />
    </div>

    <div :class="b('sort-and-view')">
      <div>
        <UiSelect
          v-model="selectedValue"
          :options="sortCategoryOptions"
          :class="b('ui-select')"
          :width="'max-content'"
        />

        <CategoryProductsViewTabs />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { UiFilter } from '~/shared/ui/filter';
import {
  sortCategoryOptions,
  sortCategoryValuesToSend,
} from '~/pages/product-catalog-category/models.ts';
import { SelectedFilterChip } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/components/selected-filters/components';
import { CategoryProductsViewTabs } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/view-tabs';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

const catalogFiltersStore = useCatalogFiltersStore();

// сортировка в фильтрах на desktop

const selectedValue = ref('');

watch(
  () => selectedValue.value,
  (newKey, oldKey) => {
    if (newKey !== oldKey) {
      catalogFiltersStore.setSortVal(
        sortCategoryValuesToSend[
          newKey as keyof typeof sortCategoryValuesToSend
        ],
      );
    }
  },
);

const { b } = useStyle('category-content-view-desktop');
</script>

<style scoped lang="scss">
$block: 'category-content-view-desktop';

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

  &__ui-select {
    //width: 200px;
  }

  &__chosen-filters {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  &__sort-and-view {
    display: flex;
    align-items: start;
    height: 100%;

    > div {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }
}
</style>
