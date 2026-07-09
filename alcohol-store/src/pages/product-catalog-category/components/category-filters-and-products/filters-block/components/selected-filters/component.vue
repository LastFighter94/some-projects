<template>
  <div :class="b('selected-filters')">
    <div
      v-if="catalogFiltersStore.getSelectedFilterChipArrValue.length"
      :class="b('fixed-child')"
    >
      <ButtonCircle
        :icon="'remove'"
        :btn-size="BtnCircleSizes.Small"
        @click="catalogFiltersStore.setSelectedFacetsToDefault()"
      />
    </div>
    <div :class="b('scrolling-row')">
      <UiFilter
        v-for="(
          item, index
        ) in catalogFiltersStore.getSelectedFilterChipArrValue"
        :key="index"
        :label="item.label"
        :clear="true"
        :count="
          String(
            catalogFiltersStore.getSelectedFacets[item.filterType][item.code]
              ?.length ?? '',
          )
        "
        @remove="() => handleRemove(item)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnCircleSizes } from '~/shared/ui/ui-button/button-circle/model.ts';
import { UiFilter } from '~/shared/ui/filter';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import type { selectedFilterChipArrValue } from '~/entities/catalog/model';

const { b } = useStyle('category-filters-and-products');

const catalogFiltersStore = useCatalogFiltersStore();

const handleRemove = (item: selectedFilterChipArrValue) => {
  catalogFiltersStore.clearSelectedFacet(item.filterType, item.code);
};
</script>

<style scoped lang="scss">
$block: 'category-filters-and-products';

.#{$block} {
  font-family: Manrope, serif;

  &__selected-filters {
    display: flex;
    width: 100%;
    position: relative;
    margin: 16px 0;
    align-items: center;

    @include small-desktop {
      display: none;
    }
  }

  &__fixed-child {
    position: sticky; /* "прилипает" к левой стороне при скролле */
    left: 0;
    z-index: 2;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 8px;
  }

  &__scrolling-row {
    display: flex;
    flex-direction: row;
    gap: 6px;
    flex-wrap: nowrap;
    overflow-x: auto;
    min-width: 0;
    max-width: 100%;
    flex: 0 0 auto;
    white-space: nowrap;
    text-overflow: ellipsis;
    height: 40px;

    // для скрытия скролла
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    ::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }
  }
}
</style>
