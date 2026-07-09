<script setup lang="ts">
import { PropType, ref, computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import {
  CatalogFilterItemType,
  CatalogFilterType,
  FilterItemEvents,
  TitleColors,
  CatalogSelectedFilterItem,
  CatalogChangedRangeFilterItem,
} from '@/features/catalog/filter-item/model';
import { FormInputRange } from '@/shared/ui/form/range-input';

const props = defineProps({
  allFilters: {
    type: Array as PropType<CatalogFilterType[]>,
    default: () => [],
  },
  filter: {
    type: Object as PropType<CatalogFilterType>,
    default: () => null,
  },
  /** * Загаловок */
  title: {
    type: String,
    default: '',
  },
  /** * Для изменения цвета загаловока */
  titleColor: {
    type: String as PropType<TitleColors>,
    default: TitleColors.default,
  },
  /** * Максимальное количество элементов для отображения */
  maxItemsCount: {
    type: Number,
    default: 5,
  },
  hideClearButton: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits([
  FilterItemEvents.changeRange,
  FilterItemEvents.updateSumValueFrom,
  FilterItemEvents.updateSumValueTo,
  FilterItemEvents.toggleShowAll,
  FilterItemEvents.toggleShowLess,
  FilterItemEvents.selectFilter,
  FilterItemEvents.clickTitle,
]);

const itemsCount = ref(props.maxItemsCount);
const isShowAll = ref(false);

const sumValueFrom = computed({
  get: () => props.filter?.sum?.valueFrom,
  set: (value) => emit(FilterItemEvents.updateSumValueFrom, value),
});

const sumValueTo = computed({
  get: () => props.filter?.sum?.valueTo,
  set: (value) => emit(FilterItemEvents.updateSumValueTo, value),
});

const toggleShowAll = () => {
  if (props.filter.items) {
    itemsCount.value = props.filter.items.length;
  }
  isShowAll.value = true;
  emit(FilterItemEvents.toggleShowAll);
};

const toggleShowLess = () => {
  itemsCount.value = props.maxItemsCount;
  isShowAll.value = false;
  emit(FilterItemEvents.toggleShowLess);
};
const selectFilter = (
  filterItem: CatalogFilterItemType,
  filter: CatalogFilterType,
) => {
  emit(FilterItemEvents.selectFilter, {
    name: filter.id,
    value: filterItem.name,
    checked: !!filterItem.checked,
    seoFacet: filterItem.seoFacet,
  } satisfies CatalogSelectedFilterItem);
  toggleShowLess();
};

function changeRange() {
  emit(FilterItemEvents.changeRange, {
    code: props.filter.id.toString(),
    valueFrom: Number(props.filter.sum?.valueFrom) || 0,
    valueTo: Number(props.filter.sum?.valueTo) || 0,
    selected: true,
  } satisfies CatalogChangedRangeFilterItem);
}

const isAnyFilterChecked = computed(() => {
  return props.allFilters?.some((filter) =>
    filter.items?.some((item) => item.checked),
  );
});

const getLink = (item: CatalogFilterItemType) => {
  const requestURL = useRequestURL();
  const currentPath = requestURL.pathname.split('/').filter(Boolean);

  if (item.seoFacet) {
    if (item.checked) {
      const seoFacetIndex = currentPath.indexOf(item.seoFacet);
      if (seoFacetIndex !== -1) {
        currentPath.splice(seoFacetIndex, 1);
      }
    } else {
      currentPath.push(item.seoFacet);
    }
  }

  return `/${currentPath.join('/')}/`;
};

const { b } = useStyle('catalog-filter-item');
</script>

<template>
  <div :class="b(true)">
    <p
      v-if="(title || filter.name) && !hideClearButton"
      :class="
        b('title', {
          default: titleColor === 'default',
          green: titleColor === 'green',
        })
      "
      @click="$emit(FilterItemEvents.clickTitle)"
    >
      {{ title || filter.name }}
    </p>
    <div v-if="filter && filter.items" :class="b('content')">
      <NuxtLink
        v-for="(item, key) in filter.items"
        v-show="key < itemsCount"
        :key="key"
        :to="isAnyFilterChecked ? null : item.seoFacet ? getLink(item) : null"
        :class="b('content-element')"
        @click.prevent="selectFilter(item, filter)"
      >
        <FormCheckbox
          v-model:value="item.checked"
          :disabled="item.disabled"
          :label="item.name"
        />
        <p v-if="item.count" :class="b('content-element-count')">{{ item.count }}</p>
      </NuxtLink>
      <p
        v-if="filter.items.length > itemsCount"
        :class="b('show-all')"
        @click="toggleShowAll"
      >
        {{ $t('catalog.filterMenu.showAll') }}
      </p>
      <p v-if="isShowAll" :class="b('close')" @click="toggleShowLess">
        {{ $t('catalog.filterMenu.close') }}
      </p>
    </div>
    <div
      v-if="filter && filter.type.includes('range') && filter.sum"
      :class="b('price-inputs')"
    >
      <FormInputRange
        v-model:startFrom="sumValueFrom"
        v-model:startTo="sumValueTo"
        :placeholder-from="filter.sum.placeholderFrom"
        :placeholder-to="filter.sum.placeholderTo"
        :min="filter.sum.min"
        :max="filter.sum.max"
        @change-range-start="changeRange"
        @change-range-end="changeRange"
      />
    </div>
    <slot />
  </div>
</template>

<style scoped lang="scss">
$block: 'catalog-filter-item';

.#{$block} {
  display: flex;
  flex-direction: column;

  &__title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    text-align: left;
    cursor: pointer;
    text-transform: capitalize;
  }
  &__title--default {
    color: color(black-dark);
  }

  &__title--green {
    color: color(primary);
  }

  &__content {
    display: flex;
    flex-direction: column;
  }

  &__content-element {
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    cursor: pointer;
  }

  &__content-element-count {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    color: color(grey-nobel);
  }

  &__price-inputs {
    margin-top: 12px;
  }

  &__show-all {
    width: max-content;
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: color(primary);
  }

  &__close {
    width: max-content;
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: color(primary);
  }

  &__range-inputs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: 10px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content-element {
      padding: 8px 16px;
    }

    &__show-all {
      margin: 8px 0 0 16px;
    }

    &__close {
      margin: 8px 0 0 16px;
    }

    &__title {
      padding: 8px 16px;
    }

    &__price-inputs {
      padding: 0 8px 0 12px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content {
      row-gap: 16px;
      padding-right: 16px;
    }

    &__show-all {
      margin-top: 12px;
    }

    &__close {
      margin-top: 12px;
    }

    &__title {
      margin-bottom: 12px;
    }
  }
}
</style>
