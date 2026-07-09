<template>
  <div :class="b()">
    <CategoryFiltersBlockDesktop
      :catalog-category-filters="catalogCategoryFilters as FiltersInfo[]"
    />

    <CategoryFiltersBlockMobile
      v-if="!isDesktop && catalogFiltersStore.getIsDisplayMobileFilters"
      :catalog-category-filters="catalogCategoryFilters as FiltersInfo[]"
    />

    <CategoryContentSection />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import { CategoryFiltersBlockDesktop } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/desktop';
import { CategoryContentSection } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section';
import { CategoryFiltersBlockMobile } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/mobile';
import {
  type FilterInfoTypePrice,
  type FiltersInfo,
  type FiltersInfoTypeCheckboxes,
  filterTypes,
} from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/models.ts';
import { type FacetDto, FacetDtoTypeEnum } from '~/entities/catalog/model';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

const { b } = useStyle('category-filters-and-products');

const { isDesktop } = useDevice();

const catalogFiltersStore = useCatalogFiltersStore();
const catalogCategoryFilters = ref<FiltersInfo[]>([]);

const route = useRoute();

onMounted(() => {
  loadFilters();
});

// Подписываемся на изменение параметра маршрута
watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId !== oldId) {
      loadFilters();
    }
  },
);

function loadFilters() {
  catalogCategoryFilters.value = [];

  // eslint-disable-next-line consistent-return
  catalogFiltersStore.getFacetResponse.forEach((i: FacetDto) => {
    if (!i?.attributes?.length) {
      return null;
    }

    if (i.type === FacetDtoTypeEnum.String) {
      i.attributes.forEach((a) => {
        catalogCategoryFilters.value.push({
          filterName: a.name,
          filterType: filterTypes.STRING,
          values:
            a?.values?.map((v) => {
              return {
                label: v.name,
                value: v.name,
                count: v.amount,
                selected: v.selected,
              };
            }) ?? [],
          selectedValues: [],
          code: a.code,
          itemKey: a.code,
          showState: false,
          searchFilterValue: '',
          isAbleToSearch: false,
        } as FiltersInfoTypeCheckboxes);
      });
    }

    if (i.type === FacetDtoTypeEnum.Number) {
      i.attributes.forEach((a) => {
        if (a?.code === 'price') {
          catalogCategoryFilters.value.push({
            filterName: a.name ?? '',
            filterType: filterTypes.price,
            showState: false,
            minValue: a.min ?? 0,
            maxValue: a.max ?? 100,
            // пока mock данные, надо кое-что уточнить
            // будет, так как с backend подобное не приходит
            values: [
              {
                label: 'from 0 to 100',
                from: 0,
                to: 100,
                value: 100,
                count: 22,
              },
              {
                label: 'from 0 to 200',
                from: 0,
                to: 200,
                value: 200,
                count: 32,
              },
            ],
          } as FilterInfoTypePrice);
        }
      });
    }
  });
}
</script>

<style scoped lang="scss">
$block: 'category-filters-and-products';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  overflow: hidden;
}
</style>
