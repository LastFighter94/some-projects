<template>
  <div :class="b()">
    <div :class="b('filter-option', { 'margin-bottom': true })">
      <section>
        <div :class="b('filter-option-name')">
          <h4>Категории</h4>
        </div>
      </section>

      <div>
        <div
          v-for="(category, cInd) in useBreadCrumbsStore().categoryBreadCrumbs"
          :key="cInd"
          :class="
            b('category-name', {
              breadCrumb:
                category.url === 'all' || route.params.id === category.url,
            })
          "
        >
          <!--              currentCategory: route.params.id === category.url,-->
          <SvgIcon
            v-if="category.url === 'all' || route.params.id === category.url"
            :name="'arrowRight'"
            :class="b('open-filter-option')"
          />
          <NuxtLink
            :to="{ name: 'category', params: { id: category.url } }"
            :class="b('category-link')"
          >
            {{ category.name }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <div
      v-for="(filter, index) in props.catalogCategoryFilters"
      :key="index"
      :class="b('filter-option')"
    >
      <div>
        <div
          v-if="
            filter.filterType === filterTypes.STRING ||
            filter.filterType === filterTypes.price
          "
          :class="
            b('filter-option-name', {
              open: filter.showState,
              'mg-bottom-small': filter.filterType === filterTypes.price,
            })
          "
        >
          <h4>
            {{ filter.filterName }}
          </h4>

          <SvgIcon
            v-if="filter.values.length > 5"
            :name="'arrowRight'"
            :class="filter?.showState && b('open-filter-option')"
            @click="filter.showState = !filter.showState"
          />
        </div>

        <section v-if="filter.filterType === filterTypes.price">
          <div :class="b('price-from-to-inputs-block')">
            <UiInput
              v-model.number="priceFrom"
              autocomplete="on"
              :input-type="'number'"
              :label="''"
              :width="'100%'"
              @update:model-value="(val) => onPriceChange(val, priceTo)"
            />

            -

            <UiInput
              v-model.number="priceTo"
              autocomplete="on"
              :input-type="'number'"
              :label="''"
              :width="'100%'"
              @update:model-value="(val) => onPriceChange(priceFrom, val)"
            />
          </div>

          <UiRangeSlider
            v-model:model-value-from="priceFrom"
            v-model:model-value-to="priceTo"
            :min="filter.minValue"
            :max="filter.maxValue"
            :step="1"
            @update:model-value-from="(val) => onPriceChange(val, priceTo)"
            @update:model-value-to="(val) => onPriceChange(priceFrom, val)"
          />
        </section>

        <section v-if="filter.filterType === filterTypes.toggle">
          <div
            v-for="(item, toggleInd) in filter.values as toggleValue[]"
            :key="toggleInd"
            :class="
              b('toggles-block', {
                lastToggle: toggleInd === filter.values.length - 1,
              })
            "
          >
            {{ item.label }}
            <Switch
              :toggle="isActiveToggle"
              :label="''"
              @change-toggle="onChange"
            />
          </div>
        </section>

        <section v-if="filter.filterType === filterTypes.STRING">
          <div
            :class="
              b('checkbox-options-wrapper', {
                open: filter.showState && filter.values.length > 5,
                close: !filter.showState && filter.values.length > 5,
              })
            "
          >
            <div
              v-for="(
                item, checkboxInd
              ) in filter.values as CheckBoxFilterValue[]"
              :key="checkboxInd"
              :class="b('checkbox-option')"
            >
              <FormCheckbox
                :label="item.label"
                :value="
                  catalogFiltersStore.getSelectedFacets?.[filter.filterType]?.[
                    filter.code
                  ]?.includes(item.label) || false
                "
                @update:value="
                  (checked: boolean) =>
                    catalogFiltersStore.setSelectedFacets(
                      filter.filterType,
                      item,
                      checked,
                      filter.code,
                    )
                "
              />

              <span> ({{ item.count }}) </span>
            </div>
          </div>
        </section>

        <section v-if="filter.filterType === filterTypes.checkboxesTree">
          <UiSearch
            v-if="filter.isAbleToSearch"
            :is-thin="true"
            :class="b('search-input')"
            :model-value="inputValue"
            placeholder="Поиск по адресу"
          />

          <div
            :class="
              b('checkbox-options-wrapper', {
                open: filter.showState && filter.values.length > 5,
                close: !filter.showState && filter.values.length > 5,
                highOpen: true,
              })
            "
          >
            <div
              v-for="(item, checkboxInd) in filter.values"
              :key="checkboxInd"
            >
              <div :class="b('checkbox-option')">
                <FormCheckbox
                  :label="item.label"
                  :value="selectedValuesMockOne.includes(item.value)"
                  @update:value="(checked: boolean) => checked"
                />

                <span> ({{ item.count }}) </span>
              </div>

              <div :class="b({ paddingLeft: true })">
                <div
                  v-for="(subItem, subCheckboxInd) in item.subItems"
                  :key="subCheckboxInd"
                  :class="b('checkbox-option')"
                >
                  <FormCheckbox
                    :label="subItem.label"
                    :value="selectedValuesMockOne.includes(subItem.value)"
                    @update:value="(checked: boolean) => checked"
                  />

                  <span> ({{ item.count }}) </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div
          v-if="filter.filterType === filterTypes.STRING"
          :class="b('filter-actions')"
        >
          <span
            v-if="filter.values.length > 5"
            :class="b('watch-all')"
            @click="filter.showState = !filter.showState"
            v-text="!filter.showState ? 'Смотреть все' : 'Скрыть'"
          />

          <span
            v-if="
              catalogFiltersStore.getSelectedFacets[filter.filterType]?.[
                filter.code
              ]
            "
            :class="b('reset-filters')"
            @click="
              catalogFiltersStore.clearSelectedFacet(
                filter.filterType,
                filter.code,
              )
            "
          >
            Сбросить
          </span>
        </div>

        <div :class="b('line')" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import {
  type CheckBoxFilterValue,
  type FiltersInfo,
  filterTypes,
  type toggleValue,
} from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/models.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { UiRangeSlider } from '~/shared/ui/range-slider';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { Switch } from '~/shared/ui/ui-form/switch';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import { usePriceFilter } from '~/pages/product-catalog-category/components/category-filters-and-products/filters-block/usePriceFilter.ts';

const { b } = useStyle('category-filters-block-desktop');

const props = defineProps<{
  catalogCategoryFilters: FiltersInfo[];
}>();

const route = useRoute();

const catalogFiltersStore = useCatalogFiltersStore();

const { priceFrom, priceTo, onPriceChange } = usePriceFilter(props);

const selectedValuesMockOne = ref<(number | string)[]>([]);

const isActiveToggle = ref<boolean>(false);

const onChange = () => {
  isActiveToggle.value = !isActiveToggle.value;
};

const inputValue = ref('');
</script>

<style scoped lang="scss">
$block: 'category-filters-block-desktop';

.#{$block} {
  font-family: Manrope, serif;
  padding-right: 20px;
  display: none;

  &__category-link {
    color: inherit;
    text-decoration: none;
    font: inherit;
  }

  &__category-link:visited,
  &__category-link:hover,
  &__category-link:active {
    color: inherit;
    text-decoration: none;
  }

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

  &__filter-option {
    display: flex;
    flex-direction: column;

    &--margin-bottom {
      margin-bottom: 10px;
    }
  }

  &__filter-option-name {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;

    &--open {
      //margin-bottom: 16px;
    }

    &--mg-bottom-small {
      margin-bottom: 6px;
    }

    > h4 {
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 25.2px */
      color: color('text-pr');
    }
  }

  &__open-filter-option {
    transform: rotate(-180deg);
  }

  &__close-filter-option {
    transform: rotate(90deg);
  }

  &__bread-crumb-arrow {
    transform: rotate(180deg);
  }

  &__price-from-to-inputs-block {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  &__toggles-block {
    display: flex;
    align-items: center;
    font-size: 16px;
    justify-content: space-between;
    margin-bottom: 10px;

    &--lastToggle {
      margin-bottom: 0;
    }
  }

  &__category-name {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    align-items: center;
    gap: 4px;
    padding: 5px 16px;

    &--breadCrumb {
      display: flex;
      color: color('amethyst-purple');
      padding: 4px 0;
      align-items: center;
      gap: 4px;
      margin: 4px 0;
    }

    @include hover {
      align-items: center;
      background-color: color('soft-violet');
      border-radius: 12px;
      color: color('amethyst-purple');
    }
  }

  &__checkbox-options-wrapper {
    scrollbar-color: color('amethyst-purple') color('white');
    scrollbar-width: thin;

    &--open {
      overflow: auto;
    }

    &--highOpen {
      height: 440px;
    }

    &--close {
      height: 180px;
      overflow: auto;
    }

    ::-webkit-scrollbar {
      width: 6px; /* ширина вертикального scrollbar */
      height: 6px; /* ширина горизонтального scrollbar */
    }

    ::-webkit-scrollbar-track {
      background: color('white');
    }

    ::-webkit-scrollbar-thumb {
      background: color('amethyst-purple');
      border-radius: 12px;
    }
  }

  &__checkbox-option {
    display: flex;
    align-items: center;
    font-size: 16px;
    margin-top: 12px;

    > span {
      color: color('dark-grey');
    }
  }

  &__filter-actions {
    display: flex;
    justify-content: space-between;
  }

  &__reset-filters,
  &__watch-all {
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    margin-top: 16px;
  }

  &__watch-all {
    color: color('amethyst-purple');
  }

  &__reset-filters {
    color: color('dark-grey');
  }

  &__line {
    background-color: color('low-grey');
    width: 100%;
    height: 1px;
    margin: 24px 24px 24px 0;
  }

  &--paddingLeft {
    padding-left: 14px;
  }
}
</style>
