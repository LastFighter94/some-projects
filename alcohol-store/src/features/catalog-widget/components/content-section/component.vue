<template>
  <div :class="b()">
    <CategoryContentView />

    <SelectedFiltersMobile />

    <ProductsCategoryGrid
      v-if="catalogWidgetStore.isProductsGridDisplay"
      :products="catalogWidgetStore.products"
      :is-loading="catalogWidgetStore.isLoading"
      :skeleton-count="catalogWidgetStore.defaultSkeleton.grid"
    />

    <ProductsCategoryFlex
      v-if="!catalogWidgetStore.isProductsGridDisplay"
      :products="catalogWidgetStore.products"
      :is-loading="catalogWidgetStore.isLoading"
      :skeleton-count="catalogWidgetStore.defaultSkeleton.row"
    />

    <MobilePopupOptions v-if="catalogWidgetStore.mobileOptionsPopup">
      <template #head>
        <h4>{{ catalogWidgetStore.mobileOptionsPopup.name }}</h4>
        <SvgIcon
          :name="'remove'"
          @click="catalogWidgetStore.setMobileOptionsPopup({ show: false })"
        />
      </template>

      <template #options>
        <div
          v-for="(option, index) in catalogWidgetStore.mobileOptionsPopup
            .options"
          :key="index"
          :class="
            b('mobile-popup-option', {
              active: activeOptions[index],
              withBorder,
            })
          "
          @click="
            updateSort(
              sortCategoryValuesToSend[
                option.value as keyof typeof sortCategoryValuesToSend
              ] as CatalogSortPayload,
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
      :page="catalogWidgetStore.pagination.currentPage"
      :total-pages="catalogWidgetStore.pagination.totalPages"
      @update:page="handlePageChange"
    />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useStyle } from '~/shared/lib/style.ts';
import { sortCategoryValuesToSend } from '~/pages/product-catalog-category/models.ts';
import ProductsCategoryGrid from './products-category-grid/component.vue';
import ProductsCategoryFlex from './products-category-flex/component.vue';
import CategoryContentView from './category-content-view/component.vue';
import SelectedFiltersMobile from '../selected-filters-mobile/component.vue';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { SvgIcon } from '~/shared/ui/svg';
import { UiPagination } from '~/shared/ui/pagination';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import type { CatalogSortPayload } from '~/entities/catalog/model';

const { b } = useStyle('category-content-section');

const route = useRoute();
const router = useRouter();

const catalogWidgetStore = useCatalogWidgetStore();

const activeOptions = computed<boolean[]>(() => {
  const { sort, desc } = route.query;

  return (
    catalogWidgetStore.mobileOptionsPopup?.options.map((option) => {
      const params =
        sortCategoryValuesToSend[
          option.value as keyof typeof sortCategoryValuesToSend
        ];

      return params.sort === sort && params.desc?.toString() === desc;
    }) ?? []
  );
});

function handlePageChange(newPage: number) {
  return catalogWidgetStore.updatePaginationViaRedirect(router, newPage);
}

function updateSort(sortVal: CatalogSortPayload) {
  catalogWidgetStore.updateSortFacet(router, sortVal);
}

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
