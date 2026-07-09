<template>
  <CatalogSortPanel
    v-if="!hideSortPanel"
    v-model:view="currentViewType"
    :model-value="sort.value"
    :options="sort.options"
    :class="b('sort-panel', true)"
    @update:model-value="updateCatalogByNewSorting"
    @update:view="updateViewType"
    @open-filter="$emit('openFilter')"
  />
  <div
    v-if="products.length"
    :class="b('content-product', { view: currentViewType }, true)"
  >
    <div v-if="isLoading" :class="b('spinner')">
      <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
    </div>
    <ProductList
      :products="products"
      :is-desktop="currentViewType === ProductCardViewType.ROW"
      :is-grid="currentViewType === ProductCardViewType.GRID"
    />
  </div>
  <UiPagination
    v-if="pagination && pagination.totalPages && pagination.currentPage"
    :page="pagination.currentPage"
    :total-pages="pagination.totalPages"
    :disabled="isLoading"
    :class="b('pagination', true)"
    @update:page="updatePageNum"
  />
</template>

<script setup lang="ts">
import { PropType, reactive, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import {
  CatalogSortPanel,
  ProductCardViewType,
} from '@/features/catalog/sort-panel';
import { ProductCardData } from '@/features/product/card';
import { UiPagination } from '@/shared/ui/pagination';
import { AbstractPagination } from '@/app/api';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { CATALOG_SPINNER_SIZE } from '@/shared/config';
import { CatalogSortParams, SORT_TYPE } from '@/entities/catalog';
import { ProductList } from '@/features/product/list';

const props = defineProps({
  products: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  viewType: {
    type: String as PropType<ProductCardViewType>,
    default: ProductCardViewType.ROW,
  },
  pagination: {
    type: Object as PropType<AbstractPagination | null>,
    default: () => null,
  },
  defaultSort: {
    type: Object as PropType<CatalogSortParams | null>,
    default: () => null,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  hideSortPanel: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const emit = defineEmits({
  updatePage: (page: number) => {
    return !!page;
  },
  openFilter: () => true,
  updateSort: (type: SORT_TYPE) =>
    type && Object.values(SORT_TYPE).includes(type),
  updateViewType: (type: ProductCardViewType) =>
    type && Object.values(ProductCardViewType).includes(type),
});
const { b } = useStyle('catalog-list');

const currentViewType = ref<ProductCardViewType>(
  isGzTheme
    ? props.viewType || ProductCardViewType.ROW
    : ProductCardViewType.ROW,
);
const sort = reactive<CatalogSortParams>({
  value: props.defaultSort?.value || '',
  options: props.defaultSort?.options || [],
});
const updateCatalogByNewSorting = (type: SORT_TYPE) => {
  if (type === sort.value) return;

  sort.value = type;
  emit('updateSort', type);
};

function updateViewType(type: ProductCardViewType) {
  emit('updateViewType', type);
}

function updatePageNum(page: number) {
  emit('updatePage', page);

  window.scrollTo({
    behavior: 'smooth',
    top: 0,
  });
}
</script>

<style scoped lang="scss">
$block: catalog-list;

:global(
    .#{$block}__content-product--view--grid
      .product-card--theme--gz
      .product-card-body__title
  ) {
  @include tablet {
    height: 40px;
  }
}

.#{$block} {
  &__content-product {
    position: relative;

    &--view {
      &--row {
        .product-card {
          border-top: 1px solid color(grey-whisper);
        }
      }
      &--grid {
        position: relative;
        display: grid;
        grid-template-columns: 1fr;
        border-top: 1px solid color(grey-whisper);

        @include tablet {
          &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 1px;
            background-color: color(white-light);
          }

          .product-card {
            border-bottom: 1px solid color(grey-whisper);
            border-right: 1px solid color(grey-whisper);
            transition: box-shadow 0.3s ease;

            &:nth-child(3n) {
              border-right: 0;
            }
            &:last-child {
              border-bottom: 0;
            }
            @include hover {
              box-shadow: 0 14px 25px 0 rgba(0, 0, 0, 0.16);
            }
          }
        }
        @media (min-width: 1600px) {
          .product-card {
            &:nth-child(3n) {
              border-right: 1px solid color(grey-whisper);
            }
            &:nth-child(4n) {
              border-right: 0;
            }
          }
        }
      }
    }
  }

  &__spinner {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color(white-light, 0.5);
    color: color(primary);
    z-index: 1;
  }

  &__pagination {
    margin-top: 20px;
  }

  &__sort-panel--theme--366 {
    order: 2;

    @include desktop {
      order: 3;
    }
  }

  &__content-product--theme--366 {
    order: 4;
    &--view--row {
      .product-card:last-child {
        border-bottom: 1px solid color(grey-whisper);
      }
    }
  }

  &__pagination--theme--366 {
    order: 5;
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__content-product--theme--gz {
    padding: 16px;
    background: color(blue-gray-fon);

    @include tablet {
      background: color(white-light);
      padding: 0;
    }
  }
}
</style>
