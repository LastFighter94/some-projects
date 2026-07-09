<template>
  <div :class="b()">
    <section v-if="catalogWidgetStore.categories.length" :class="b('category')">
      <h4 :class="b('category-name')">Категории</h4>
      <CategoryMenu :categories="catalogWidgetStore.categories" />
    </section>

    <template
      v-for="(filterGroupByType, groupIndex) in catalogWidgetStore.facets"
      :key="groupIndex"
    >
      <template
        v-for="(filter, filterIndex) in filterGroupByType.attributes"
        :key="filterIndex"
      >
        <FilterItemSpoiler
          v-if="filterGroupByType.type === FacetDtoTypeEnum.Number"
          :name="filter.name"
          :default-open="true"
          gap="6"
        >
          <FilterItemRange v-bind="filter" />
        </FilterItemSpoiler>

        <FilterItemSpoiler
          v-if="filterGroupByType.type === FacetDtoTypeEnum.String"
          :name="filter.name"
          :default-open="filterIndex < 5"
          gap="12"
        >
          <FilterItemCheckbox v-bind="filter" :attribute-index="filterIndex" />
        </FilterItemSpoiler>

        <div :class="b('line')" />
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import FilterItemRange from '../filter-item-range/component.vue';
import FilterItemSpoiler from '../filter-item-spoiler/component.vue';
import FilterItemCheckbox from '../filter-item-checkbox/component.vue';
import CategoryMenu from '../category-menu/component.vue';
import { FacetDtoTypeEnum } from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';

const { b } = useStyle('catalog-sidebar');

const catalogWidgetStore = useCatalogWidgetStore();
</script>

<style scoped lang="scss">
$block: 'catalog-sidebar';

.#{$block} {
  padding-right: 20px;
  display: none;

  @include small-desktop {
    display: block;
    max-width: 260px;
    min-width: 240px;
  }

  @include desktop {
    display: block;
    max-width: 300px;
    min-width: 280px;
  }

  &__category {
    margin-bottom: 10px;
  }

  &__category-name {
    @include font(h5);
  }

  &__line {
    background-color: color('low-grey');
    width: 100%;
    height: 1px;
    margin: 24px 24px 24px 0;
  }
}
</style>
