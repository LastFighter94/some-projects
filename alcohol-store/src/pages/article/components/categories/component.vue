<template>
  <div :class="b()">
    <div :class="b('tabs')">
      <UiTabFilter
        text="Все статьи"
        :selected="selectedCategoryId === allCategoriesKey"
        @update:selected="onSelectAllCategories()"
      />
      <UiTabFilter
        v-for="category in categories"
        :key="category.id"
        :text="category.name"
        :selected="selectedCategoryId === category.id"
        @update:selected="onSelectTab(category)"
      />
    </div>

    <div :class="b('all-categories')" @click="setShowPopup(true)">
      <p :class="b('text')">
        {{ allCategoriesTitle }}
        <SvgIcon :class="b('icon')" name="arrowRight" />
      </p>
    </div>
    <MobilePopupOptions v-if="showPopup">
      <template #head>
        <h4>{{ allCategoriesTitle }}</h4>
        <SvgIcon :name="'remove'" @click="setShowPopup(false)" />
      </template>
      <template #options>
        <div
          :class="
            b('mobile-popup-option', {
              active: selectedCategoryId === allCategoriesKey,
              withBorder,
            })
          "
          @click="onSelectAllCategories()"
        >
          {{ allCategoriesTitle }}
          <SvgIcon
            v-if="selectedCategoryId === allCategoriesKey && withCheckmark"
            name="checkmark"
          />
        </div>
        <div
          v-for="category in categories"
          :key="category.id"
          :class="
            b('mobile-popup-option', {
              active: selectedCategoryId === category.id,
              withBorder,
            })
          "
          @click="onSelectTab(category)"
        >
          {{ category.name }}
          <SvgIcon
            v-if="selectedCategoryId === category.id && withCheckmark"
            name="checkmark"
          />
        </div>
      </template>
    </MobilePopupOptions>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { UiTabFilter } from '~/shared/ui/tab-filter';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { useStyle } from '~/shared/lib/style';
import type { ArticleCategoryFromServer } from '~/entities/article';

const withBorder = false;
const withCheckmark = true;
const allCategoriesKey = 'all-categories';
const allCategoriesTitle = 'Все категории';

const props = defineProps<{
  categories: ArticleCategoryFromServer[];
  defaultSelectedCategory?: ArticleCategoryFromServer | null;
}>();

const emits = defineEmits<{
  (e: 'select-category', category: ArticleCategoryFromServer): void;
  (e: 'reset-categories'): void;
}>();

const selectedCategoryId = ref<string>(
  props.defaultSelectedCategory?.id ?? allCategoriesKey,
);
const showPopup = ref<boolean>(false);

function setShowPopup(show: boolean) {
  showPopup.value = show;
}

function onSelectAllCategories() {
  selectedCategoryId.value = allCategoriesKey;
  emits('reset-categories');
}

function onSelectTab(category: ArticleCategoryFromServer) {
  selectedCategoryId.value = category.id;
  emits('select-category', category);
}

const { b } = useStyle('article-categories');
</script>

<style scoped lang="scss">
$block: 'article-categories';

.#{$block} {
  &__tabs {
    display: none;

    @include small-desktop {
      margin-top: 20px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
  }

  &__all-categories {
    width: 100%;
    padding: 12px 16px;
    margin-top: 12px;
    border-radius: 16px;
    background-color: color(ghost-lavender);

    @include small-desktop {
      display: none;
    }
  }

  &__text {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: color(shadow-plum);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
  }

  &__mobile-popup-option {
    display: flex;
    padding: 11px 20px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;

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
