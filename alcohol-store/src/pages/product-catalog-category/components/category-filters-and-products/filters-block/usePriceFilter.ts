import { ref, computed, watch } from 'vue';
import debounce from 'lodash/debounce';
import {
  type FilterInfoTypePrice,
  type FiltersInfo,
  filterTypes,
} from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/models.ts';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts'; // если нужно

export function usePriceFilter(props: {
  catalogCategoryFilters: FiltersInfo[];
}) {
  // Находим price-фильтр из пропсов
  const priceFilter = computed(
    () =>
      props.catalogCategoryFilters.find(
        (i) => i.filterType === filterTypes.price,
      ) as FilterInfoTypePrice | undefined,
  );

  const catalogFiltersStore = useCatalogFiltersStore();

  // Локальные значения
  const priceFrom = ref(0);
  const priceTo = ref(0);
  const isPriceInitialized = ref(false);

  // Синхронизация priceFilter → локальные поля
  watch(
    priceFilter,
    (pf) => {
      if (!pf) return;

      priceFrom.value = pf.minValue;
      priceTo.value = pf.maxValue;

      isPriceInitialized.value = true;
    },
    { immediate: true },
  );

  // Debounce-обёртка
  const updateNumberFacetDebounced = debounce(
    (min: number, max: number | string) => {
      updateNumberFacet(min, max);
    },
    1000,
  );

  function onPriceChange(from: number, to: number) {
    if (!isPriceInitialized.value) return;
    updateNumberFacetDebounced(from, to);
  }

  function updateNumberFacet(min: number, max: number | string) {
    const checked = true;

    catalogFiltersStore.setSelectedFacets(
      'NUMBER',
      { label: `${min}-${max}`, value: { min, max } },
      checked,
      'price',
    );
  }

  return {
    priceFrom,
    priceTo,
    onPriceChange,
  };
}
