<template>
  <div :class="b()">
    <div v-if="catalogFiltersStore.getCategoryName !== categoryNames.products">
      <CategoryContentView />

      <CategorySelectedFilters />

      <ProductsCategoryGrid
        v-if="catalogFiltersStore.getIsProductsGridDisplay"
        :products="catalogFiltersStore.getProductsArr"
        :has-boxes="catalogFiltersStore.getProductsArr.length > 20"
      />

      <ProductsCategoryFlex
        v-if="!catalogFiltersStore.getIsProductsGridDisplay"
        :products="catalogFiltersStore.getProductsArr"
        :has-boxes="catalogFiltersStore.getProductsArr.length > 20"
      />
    </div>

    <!-- если категория продукты - то мы не отображаем ничего кроме grid с выбором на категории продуктов и блок с категориями -->
    <CategoryGridProducts v-else />

    <MobilePopupOptions v-if="catalogFiltersStore.getIsShowMobilePopupOptions">
      <template #head>
        <h4>{{ catalogFiltersStore.getMobilePopupOptionsName }}</h4>
        <SvgIcon
          :name="'remove'"
          @click="catalogFiltersStore.setIsShowMobilePopupOptions(false)"
        />
      </template>

      <template #options>
        <div
          v-for="(option, index) in catalogFiltersStore.getMobilePopupOptions"
          :key="index"
          :class="
            b('mobile-popup-option', {
              active:
                sortCategoryValuesToSend[
                  option.value as keyof typeof sortCategoryValuesToSend
                ].sort === catalogFiltersStore.getSortVal?.sort &&
                sortCategoryValuesToSend[
                  option.value as keyof typeof sortCategoryValuesToSend
                ].desc === catalogFiltersStore.getSortVal?.desc,
              withBorder,
            })
          "
          @click="
            catalogFiltersStore.setSortVal(
              sortCategoryValuesToSend[
                option.value as keyof typeof sortCategoryValuesToSend
              ],
            )
          "
        >
          {{ option.label }}
          <SvgIcon
            v-if="option.value === '1' && withCheckmark"
            name="checkmark"
          />
        </div>
      </template>
    </MobilePopupOptions>

    <UiPagination
      :page="catalogFiltersStore.getCurrentPage"
      :total-pages="catalogFiltersStore.getTotalPages"
      @update:page="handlePageChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import { sortCategoryValuesToSend } from '~/pages/product-catalog-category/models.ts';
import { ProductsCategoryGrid } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/products-category-grid';
import { ProductsCategoryFlex } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/products-category-flex';
import { CategoryContentView } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/category-content-view';
import { CategorySelectedFilters } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/components/selected-filters';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { categoryNames } from '~/entities/catalog/model/store-model.ts';
import { CategoryGridProducts } from '~/pages/product-catalog-category/components/category-grid-products';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { SvgIcon } from '~/shared/ui/svg';
import { UiPagination } from '~/shared/ui/pagination';
import { catalogApi } from '~/entities/catalog';
import { CatalogFacetSort } from '~/entities/catalog/model';

const { b } = useStyle('category-content-section');

const page = ref(1);

const catalogFiltersStore = useCatalogFiltersStore();

const route = useRoute();
const routeName = route.name;

const categoryId = route.params.id as string | undefined;
const currentCategory = categoryId ?? 'default';

watch(
  [
    () => catalogFiltersStore.getCategoryProductsBeingFetchedNum,
    () => catalogFiltersStore.getSortVal,
  ],
  async ([selectedRefreshTimes, newSortVal]) => {
    if (selectedRefreshTimes === 0 || selectedRefreshTimes === 1) return;
    const response = await catalogApi.getCatalogPage(routeName, {
      size: catalogFiltersStore.getSizePerPage,
      filters: {
        category: currentCategory,
        facets: catalogFiltersStore.getSelectedFacets,
      },
      sort: newSortVal?.sort as CatalogFacetSort,
      desc: newSortVal?.desc,
      page: catalogFiltersStore.getCurrentPage,
    });

    const data = response?.data;

    if (data?.products) {
      catalogFiltersStore.setTotalPages(
        data.products.total < catalogFiltersStore.getSizePerPage
          ? 0
          : Math.ceil(data.products.total / catalogFiltersStore.getSizePerPage),
      );
      catalogFiltersStore.setCategoryInfoObj(response);
      catalogFiltersStore.setProductsArr(data.products.items);
    }
  },
  { deep: true, immediate: true },
);

const handlePageChange = (newPage: number) => {
  page.value = newPage;
  catalogFiltersStore.setCurrentPage(newPage);
  catalogFiltersStore.setIncrementToCategoryProductsBeingFetchedNum();
};

const withBorder = false;
const withCheckmark = true;
</script>

<style scoped lang="scss">
$block: 'category-content-section';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;
  width: 100%;

  &__mobile-popup-option {
    display: flex;
    padding: 11px 20px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    /* Desktop/Medium_14 */
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */

    &--withBorder {
      border-bottom: color('low-grey');
    }

    &--active {
      background-color: color('soft-violet');
      color: color('amethyst-purple');
    }
  }
}
</style>
