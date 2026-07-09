<template>
  <div :class="b({ withFilters: true })">
    <div :class="b('chosen-filters')">
      <SelectedFilterChipDesktop
        v-for="(attribute, index) in catalogWidgetStore.selectedFacetsToDisplay"
        :key="index"
        :attribute="attribute"
      />
      <UiFilter
        v-if="catalogWidgetStore.selectedFacetsToDisplay.length"
        :label="'Сбросить все'"
        @click="clearAll()"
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
import { useStyle } from '~/shared/lib/style.ts';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { UiFilter } from '~/shared/ui/filter';
import {
  sortCategoryOptions,
  sortCategoryValuesToSend,
  sortOptionsRusDict,
} from '~/pages/product-catalog-category/models.ts';
import SelectedFilterChipDesktop from '~/features/catalog-widget/components/selected-filter-chip-desktop/component.vue';
import CategoryProductsViewTabs from '../components/view-tabs/component.vue';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import {
  AllowedCatalogWidgetQueryKey,
  type CatalogSortPayload,
} from '~/entities/catalog/model';

const router = useRouter();
const route = useRoute();
const catalogWidgetStore = useCatalogWidgetStore();

// сортировка в фильтрах на desktop

const selectedValue = ref('');

watch(
  () => selectedValue.value,
  (newKey, oldKey) => {
    if (newKey !== oldKey) {
      catalogWidgetStore.updateSortFacet(
        router,
        sortCategoryValuesToSend[
          newKey as keyof typeof sortCategoryValuesToSend
        ] as CatalogSortPayload,
      );
    }
  },
);

function clearAll() {
  return catalogWidgetStore.resetAllSelectedFacets(router);
}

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
