<template>
  <div v-if="selectedFilters.length" :class="b('selected-filters')">
    <div :class="b('fixed-child')">
      <ButtonCircle
        :icon="'remove'"
        :btn-size="BtnCircleSizes.Small"
        @click="clearAll()"
      />
    </div>
    <div :class="b('scrolling-row')">
      <UiFilter
        v-for="(filter, index) in selectedFilters"
        :key="index"
        :label="filter.name"
        :clear="true"
        :count="numValues[index]"
        active
        @click="openFilter(filter)"
        @remove="clearSelectedFilter($event, filter)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnCircleSizes } from '~/shared/ui/ui-button/button-circle/model.ts';
import { UiFilter } from '~/shared/ui/filter';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import {
  type CatalogAttributeWithType,
  FacetDtoTypeEnum,
} from '~/entities/catalog/model';
import type { ClearedCatalogWidgetFacet } from '~/features/catalog-widget/store/model.ts';

const { b } = useStyle('category-filters-and-products');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const selectedFilters = computed<CatalogAttributeWithType[]>(
  () => catalogWidgetStore.selectedFacetsToDisplay,
);

const numValues = computed<string[]>(() =>
  catalogWidgetStore.selectedFacetsToDisplay.map((attr) => {
    const len = attr.values.filter((v) => !!v.selected).length;

    return len ? len.toString() : '';
  }),
);

function clearAll() {
  return catalogWidgetStore.resetAllSelectedFacets(router);
}

function openFilter(filter: CatalogAttributeWithType) {
  catalogWidgetStore.setShowMobileFilterDetailPopup({
    show: true,
    params: {
      facetIndex: catalogWidgetStore.facets.findIndex(
        (v) => v.type === filter.type,
      ),
      attributeIndex: filter.index,
    },
  });
}

function clearSelectedFilter(
  event: MouseEvent,
  filter: CatalogAttributeWithType,
) {
  event.stopPropagation();
  const params: ClearedCatalogWidgetFacet = {
    type: filter.type,
    code: filter.code,
    attributeIndex: filter.index,
  };

  if (params.type === FacetDtoTypeEnum.Number) {
    if ('min' in filter) {
      params.postfix = catalogWidgetStore.postfixForNumAttribute.min;
    } else if ('max' in filter) {
      params.postfix = catalogWidgetStore.postfixForNumAttribute.max;
    }
  }

  return catalogWidgetStore.clearSelectedFacet(router, params);
}
</script>

<style scoped lang="scss">
$block: 'category-filters-and-products';

.#{$block} {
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
