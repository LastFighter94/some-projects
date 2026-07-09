<template>
  <div :class="b()">
    <span class="" @click="toggleModal">
      <slot name="openerButton" @click="toggleModal" />
    </span>
    <ModalDialog
      v-if="modal"
      ref="refModal"
      v-model:show="modal"
      :is-fullscreen="{ mobile: true, tablet: true }"
      @close="toggleClose"
    >
      <template #header>
        <div :class="b('header')">
          <div
            v-if="isShowFilters"
            :class="b('remove')"
            @click="$emit(FilterMenuEvents.clearAll)"
          >
            Сбросить
          </div>
          <button
            v-if="isShowPrice || isShowTags"
            type="button"
            :class="b('header-back')"
            @click="toggleBack"
          >
            Назад
          </button>
          <h2 :class="b('header-title')">Фильтр</h2>
        </div>
      </template>
      <template #content>
        <div v-if="isShowFilters">
          <div
            v-for="(item, index) in filter"
            :key="index"
            :class="
              b('item', {
                'with-filters': !!item.items?.some(
                  (itemFilter) => itemFilter.checked,
                ),
              })
            "
            @click="toggleItem(item)"
          >
            <div :class="b('title-block')">
              {{ item.name }}
              <p
                v-for="itemFilter in item.items"
                :key="itemFilter.name"
                :class="b('selected-filters-list')"
              >
                <span v-if="itemFilter.checked" :class="b('selected-filter')">
                  {{ itemFilter.name }}
                </span>
              </p>
            </div>

            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="24" height="24" />
          </div>
        </div>

        <CatalogFilterMenuMobilePrice
          v-if="isShowPrice && !isShowFilters"
          v-model:startFrom="sumValueFrom"
          v-model:startTo="sumValueTo"
          :min="selectedFilter?.sum?.min"
          :max="selectedFilter?.sum?.max"
          @change-range-start="changeRange"
          @change-range-end="changeRange"
          @update-value-from="onUpdateValueFrom"
          @update-value-to="onUpdateValueTo"
          @reset="resetPrice"
        />

        <CatalogFilterMenuMobileTags
          v-if="isShowTags && !isShowFilters && selectedFilter"
          :items="selectedFilter.items"
          @select-filter="selectFilter($event, selectedFilter)"
        />
        <div v-if="isLoading" :class="b('spinner')">
          <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
        </div>
      </template>

      <template #footer>
        <UiButton :class="b('footer')" full-width @click="showProducts">
          Показать {{ total }}
        </UiButton>
      </template>
    </ModalDialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, PropType, ref, watch, nextTick } from 'vue';
import { useRoute, navigateTo } from 'nuxt/app';
import {
  FilterMenuEvents,
  CatalogFilterType,
  CATALOG_FILTER_ITEM_ENUM,
  CatalogFilterItemType,
  CatalogSelectedFilterItem,
  FilterItemEvents,
  CatalogChangedRangeFilterItem,
} from '@/features/catalog/filter-item/model';
import { useStyle } from '@/shared/lib/style.ts';
import { UiButton } from '@/shared/ui/button';
import { CatalogFilterMenuMobilePrice } from '@/features/catalog/filter-menu-mobile-price';
import { CatalogFilterMenuMobileTags } from '@/features/catalog/filter-menu-mobile-tags';
import { IconName, UiIcon } from '@/shared/ui/icon';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { CATALOG_SPINNER_SIZE, TOTAL_PRODUCT_LOCALE } from '@/shared/config';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { ModalDialog } from '@/shared/ui/modal/dialog';

const modal = defineModel({ type: Boolean, default: false });
const refModal = ref<InstanceType<typeof ModalDialog> | null>(null);
const props = defineProps({
  filter: {
    type: Array as PropType<CatalogFilterType[]>,
    default: () => [],
  },
  totalProducts: {
    type: Number,
    default: 0,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

const selectedFilter = ref<CatalogFilterType | null>(null);
const lastRangeFrom = ref<number | null>(null);
const lastRangeTo = ref<number | null>(null);
const isShowPrice = ref(false);
const isShowTags = ref(false);
const isShowFilters = ref(true);
const route = useRoute();

const sumValueFrom = computed({
  get: () => selectedFilter.value?.sum?.valueFrom,
  set: (value) => {
    if (selectedFilter.value?.sum) {
      selectedFilter.value.sum.valueFrom = value as number;
    }
  },
});

const sumValueTo = computed({
  get: () => selectedFilter.value?.sum?.valueTo,
  set: (value) => {
    if (selectedFilter.value?.sum) {
      selectedFilter.value.sum.valueTo = value as number;
    }
  },
});

const emit = defineEmits({
  selectFilter(item: CatalogSelectedFilterItem) {
    return !!(item && item.name);
  },
  [FilterMenuEvents.clearAll]() {
    return true;
  },
  [FilterItemEvents.changeRange](range: CatalogChangedRangeFilterItem) {
    return !!(
      range &&
      range.code &&
      'valueFrom' in range &&
      'valueTo' in range &&
      'selected' in range
    );
  },
});

const selectFilter = (
  filterItem: CatalogFilterItemType,
  filter: CatalogFilterType,
) => {
  emit('selectFilter', {
    name: filter.id,
    value: filterItem.name,
    checked: !!filterItem.checked,
    seoFacet: filterItem.seoFacet,
  });
};

watch(
  () =>
    selectedFilter.value?.sum && [
      selectedFilter.value.sum.valueFrom,
      selectedFilter.value.sum.valueTo,
    ],
  () => {},
);

async function changeRange() {
  if (!selectedFilter.value?.sum) return;

  await nextTick();

  const from = Number(selectedFilter.value.sum.valueFrom) || 0;
  const to = Number(selectedFilter.value.sum.valueTo) || 0;

  if (lastRangeFrom.value === from && lastRangeTo.value === to) return;

  selectedFilter.value.sum.selected = true;

  lastRangeFrom.value = from;
  lastRangeTo.value = to;

  emit(FilterItemEvents.changeRange, {
    code: selectedFilter.value.id.toString(),
    valueFrom: from,
    valueTo: to,
    selected: true,
  } satisfies CatalogChangedRangeFilterItem);
}

function resetPrice() {
  if (selectedFilter.value?.sum) {
    selectedFilter.value.sum.selected = false;
  }

  const code =
    typeof selectedFilter.value?.id === 'string'
      ? selectedFilter.value?.id
      : '';

  emit(FilterItemEvents.changeRange, {
    code,
    valueFrom: Number(selectedFilter.value?.sum?.valueFrom) || 0,
    valueTo: Number(selectedFilter.value?.sum?.valueTo) || 0,
    selected: false,
  } satisfies CatalogChangedRangeFilterItem);

  lastRangeFrom.value = null;
  lastRangeTo.value = null;
}

watch(
  () => props.filter,
  (value) => {
    if (props.isLoading) return;

    if (value && selectedFilter.value) {
      const currentFilter = value.find(
        (item) => item.id === selectedFilter.value?.id,
      );

      if (currentFilter) {
        selectedFilter.value = currentFilter;
      }
    }
  },
);

watch(
  () => props.isLoading,
  (loading) => {
    if (!loading && props.filter && selectedFilter.value) {
      const currentFilter = props.filter.find(
        (item) => item.id === selectedFilter.value?.id,
      );

      if (currentFilter) {
        selectedFilter.value = currentFilter;
      }
    }
  },
);
const toggleModal = () => {
  modal.value = !modal.value;
};
const total = computed<string>(() => {
  return `${props.totalProducts} ${declensionOfNum(props.totalProducts, TOTAL_PRODUCT_LOCALE)}`;
});

const toggleBack = () => {
  isShowFilters.value = true;
  isShowTags.value = false;
  isShowPrice.value = false;
};

const toggleClose = () => {
  modal.value = false;
  isShowFilters.value = true;
  isShowTags.value = false;
  isShowPrice.value = false;
};

function showProducts() {
  if (refModal.value) {
    refModal.value.closeDialog();
    if (route.query.page) {
      navigateTo({
        path: route.path,
        query: {
          ...route.query,
          page: 1,
        },
      });
    }
  }
}

const toggleItem = (item: CatalogFilterType) => {
  if (item.name === CATALOG_FILTER_ITEM_ENUM.PRICE) {
    selectedFilter.value = item;
    isShowPrice.value = true;
    isShowFilters.value = false;
    return;
  }
  if (item.type === 'checkbox' && item.items) {
    isShowTags.value = true;
    isShowFilters.value = false;
    selectedFilter.value = item;
  }
};

function onUpdateValueFrom(value: string | number) {
  if (selectedFilter.value?.sum) {
    selectedFilter.value.sum.valueFrom = value;
  }
}
function onUpdateValueTo(value: string | number) {
  if (selectedFilter.value?.sum) {
    selectedFilter.value.sum.valueTo = value;
  }
}

const { b } = useStyle('ui-filter-menu-mobile');
</script>

<style lang="scss" scoped>
.index-page {
  &__title {
    color: color(denim);
  }
}

.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(20px);
  opacity: 0;
}

.ui-filter-menu-mobile {
  &__header {
    box-shadow: 0 2px 8px 0 #00000014;
    height: 56px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }

  &__header-close {
    position: absolute;
    top: 16px;
    right: 16px;
    cursor: pointer;
  }

  &__header-back {
    position: absolute;
    top: 16px;
    left: 16px;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: color(grey-nobel);
    cursor: pointer;
    background-color: transparent;
    border: 0;
  }

  &__remove {
    position: absolute;
    top: 20px;
    left: 16px;
    font-size: 14px;
    color: color(grey-nobel);
    cursor: pointer;
    @include fontCapture(20px);
  }

  &__header-title {
    text-align: center;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: color(mine-shaft);
  }

  &__footer {
    padding: 8px 16px 16px 16px;
    background-color: color(white-light);
  }

  &__item {
    padding: 20px 16px;
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    text-align: left;
    color: color(mine-shaft);
    border-bottom: solid 1px color(grey-whisper);
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;

    &--with-filters {
      padding: 10px 16px;

      .ui-filter-menu-mobile {
        &__title-block {
          @include fontCapture;
          line-height: 20px;
          color: color(grey-dim);
        }

        &__selected-filter {
          @include fontBoldRegular;
          line-height: 24px;
          color: color(black-dark);
        }
      }
    }
  }

  &__title {
    text-align: center;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: color(mine-shaft);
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
}
</style>
