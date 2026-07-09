<template>
  <div :class="b('', true)">
    <CatalogFilterItem
      :title="$t('catalog.filterMenu.clearAll')"
      :title-color="TitleColors.green"
      :hide-clear-button="isHideClearButton"
      @click-title="$emit(FilterMenuEvents.clearAll)"
    >
      <div v-show="!isHideChips" :class="b('chips')">
        <UiChip
          v-for="item in selectedRangeFilters"
          :key="item.id"
          :label="item.name"
          :class="b('chip')"
          clear
          @remove="removeSelectedRange(item)"
        />
        <UiChip
          v-for="item in selectedFilters"
          :key="item.id"
          :label="
            item.filterId === 'prescription'
              ? getPrescriptionText(item.name)
              : item.name
          "
          :class="b('chip')"
          clear
          @remove="removeSelectedCategory(item)"
        />
      </div>
      <template v-if="isGzTheme && subCategoriesWithRoutes">
        <NuxtLink
          v-for="(category, i) in subCategoriesWithRoutes"
          v-show="i < maxSubCategoriesCount || isShowAllSubCategories"
          :key="category.name + i"
          :class="b('selected-item')"
          :to="category.link"
        >
          {{ category.name }}
        </NuxtLink>
        <p
          v-if="
            subCategoriesWithRoutes.length > maxSubCategoriesCount &&
            !isShowAllSubCategories
          "
          :class="b('show-all')"
          @click="isShowAllSubCategories = true"
        >
          {{ $t('catalog.filterMenu.showAll') }}
        </p>
      </template>
    </CatalogFilterItem>
    <span :class="b('divider')" />
    <div
      v-for="(filterItem, key) in filter"
      :key="filterItem.id"
      :class="
        b('item', {
          'show-all': isShowAll && currentItem === key,
          'show-less': !isShowAll && currentItem === key,
        })
      "
    >
      <CatalogFilterItem
        :filter="filterItem"
        :all-filters="filter"
        @update-sum-value-from="updateSumValueFrom(filterItem, $event)"
        @update-sum-value-to="updateSumValueTo(filterItem, $event)"
        @toggle-show-all="toggleShowAll(key)"
        @toggle-show-less="toggleShowLess"
        @select-filter="$emit(FilterItemEvents.selectFilter, $event)"
        @change-range="$emit(FilterItemEvents.changeRange, $event)"
      />
      <!--      <span v-if="key < 4" :class="b('divider')" />-->
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiChip } from '@/shared/ui/chip';
import { CatalogFilterItem } from '../filter-item';

import {
  CatalogChangedRangeFilterItem,
  CatalogFilterSelectedItem,
  CatalogFilterType,
  CatalogSelectedFilterItem,
  FilterItemEvents,
  FilterMenuEvents,
  TitleColors,
} from '@/features/catalog/filter-item/model';
import { ProductTagProp } from '@/features/product/tag';
import { formatCurrency } from '@/shared/lib/formatter';
import { routerPath } from '@/router';

const {
  public: { isGzTheme },
} = useRuntimeConfig();
const props = defineProps({
  filter: {
    type: Array as PropType<CatalogFilterType[]>,
    default: () => [],
  },
  subCategories: {
    type: Array as PropType<ProductTagProp[]>,
    default: () => [],
  },
  maxSubCategoriesCount: {
    type: Number,
    default: 5,
  },
  isSearchPage: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits({
  [FilterItemEvents.selectFilter](filterQuery: CatalogSelectedFilterItem) {
    return !!(
      filterQuery &&
      filterQuery.name &&
      filterQuery.value &&
      'checked' in filterQuery
    );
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

const subCategoriesWithRoutes = computed(() =>
  props.subCategories.map((category) => ({
    name: category.name,
    link: routerPath.categoryId({ id: category.url }),
  })),
);

const isHideClearButton = computed(() => {
  return (
    selectedRangeFilters.value.length <= 0 && selectedFilters.value.length <= 0
  );
});

const isHideChips = computed(() => {
  return (
    isHideClearButton.value ||
    (!props.isSearchPage && isGzTheme && props.subCategories.length <= 0)
  );
});

const selectedFilters = computed<CatalogFilterSelectedItem[]>(() => {
  return props.filter.reduce((prev: CatalogFilterSelectedItem[], val) => {
    const checked = val.items
      ?.filter((val) => val.checked)
      .map((item) => ({ ...item, filterId: val.id }));

    if (checked && checked.length) {
      prev.push(...checked);
    }

    return prev;
  }, []);
});
const selectedRangeFilters = computed<CatalogFilterType[]>(() => {
  return props.filter
    .filter((item) => item.type === 'range' && item.sum && item.sum.selected)
    .map((item) => ({
      ...item,
      name: `от ${item.sum?.valueFrom} до ${formatCurrency(Number(item.sum?.valueTo))}`,
    }));
});

const isShowAll = ref(false);
const isShowAllSubCategories = ref(false);
const currentItem = ref<string | number>(0);

const getPrescriptionText = (prescription: string) => {
  return prescription === 'да' ? 'По рецепту' : 'Без рецепта';
};

const removeSelectedCategory = (item: CatalogFilterSelectedItem) => {
  emit(FilterItemEvents.selectFilter, {
    name: item.filterId.toString(),
    value: item.name,
    checked: !!item.checked,
    seoFacet: item.seoFacet,
  });
};

const toggleShowAll = (key: number | string) => {
  currentItem.value = key;
  isShowAll.value = true;
};

const toggleShowLess = () => {
  isShowAll.value = false;
};

const updateSumValueTo = (
  filter: CatalogFilterType,
  value: number | string,
) => {
  if (filter.sum) {
    filter.sum.valueTo = value;
  }
};
const updateSumValueFrom = (
  filter: CatalogFilterType,
  value: number | string,
) => {
  if (filter.sum) {
    filter.sum.valueFrom = value;
  }
};

function removeSelectedRange(item: CatalogFilterType) {
  if (item.sum) {
    item.sum.selected = false;
  }

  emit(FilterItemEvents.changeRange, {
    code: item.id.toString(),
    valueFrom: Number(item.sum?.valueFrom) || 0,
    valueTo: Number(item.sum?.valueTo) || 0,
    selected: false,
  } satisfies CatalogChangedRangeFilterItem);
}

const { b } = useStyle('catalog-filter-menu');
</script>

<style scoped lang="scss">
$block: 'catalog-filter-menu';

.#{$block} {
  max-width: 282px;
  padding: 0 20px 0 12px;
  display: flex;
  flex-direction: column;
  row-gap: 32px;
  margin-bottom: 20px;

  &__item {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
  }

  &__item--show-all {
    max-height: 272px;
    overflow-y: scroll;
  }

  &__item--show-less {
    overflow-y: auto;
  }

  &__chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  &__chip {
    max-width: 100%;
    height: auto;
    min-height: 40px;
  }

  &__divider {
    display: none;
    width: 100%;
    height: 1px;
    background: color(grey-dark-silver);
    margin: 2px 0;
  }

  &__selected-item {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    text-align: left;
    color: color(black-dark);
    text-decoration: none;
    transition: 0.3s ease;

    &:not(:first-child) {
      margin-top: 8px;
    }

    @include hover {
      color: color(secondary);
    }
  }

  &__show-all {
    @include fontMedRegular;
    margin-top: 8px;
    color: color(primary);
    cursor: pointer;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__divider {
      display: inline-block;
      background: color(grey-concrete);
    }

    &__chips {
      margin-bottom: 8px;
    }

    &__item {
      @include scrollbar;
      overflow-y: auto;
    }

    &__item--show-less {
      overflow-y: auto;
    }
  }
}

.#{$block}--theme--366 {
  &.#{$block} {
    row-gap: 32px;
  }

  .#{$block} {
    &__chips {
      margin-left: 12px;
      padding-bottom: 16px;
      border-bottom: 1px solid color(grey-whisper);
    }

    &__item {
      @include scrollbar;
      overflow-y: auto;
    }

    &__item--show-less {
      overflow-y: auto;
    }
  }
}
</style>
