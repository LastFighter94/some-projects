<template>
  <div :class="b()">
    <PageHeaderSection name="Частые вопросы" />

    <div :class="b('container')">
      <div :class="b('sidebar')">
        <div
          v-for="category in faqData"
          :key="category.title"
          :class="
            b('category-nav', {
              active: activeCategory === category.title,
            })
          "
          @click="setActiveCategory(category.title)"
        >
          {{ category.title }}
        </div>
      </div>

      <div :class="b('content')">
        <div
          v-for="item in activeCategoryItems"
          :key="item.title"
          :class="b('item')"
        >
          <div
            :class="
              b('item-header', {
                expanded: isExpanded(item.title),
              })
            "
            @click="toggle(item.title)"
          >
            <span :class="b('item-title')">
              {{ item.title }}
            </span>

            <div
              :class="
                b('arrow-icon', {
                  active: isExpanded(item.title),
                })
              "
            >
              <SvgIcon name="svgArrowDown" />
            </div>
          </div>

          <div v-if="isExpanded(item.title)" :class="b('item-content')">
            {{ item.value }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { PageHeaderSection } from '~/features/page-header-section';
import type { FaqCategory, FaqItem } from '~/pages/faq/model';
import { faqMock } from '~/pages/faq/model';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('faq-desktop-content');

// активная категория
const activeCategory = ref<string>(faqMock[0]?.title || '');

// открытый вопрос (один)
const expandedTitle = ref<string | null>(null);

// данные
const faqData = computed<FaqCategory[]>(() => faqMock);

// элементы активной категории
const activeCategoryItems = computed<FaqItem[]>(() => {
  const category = faqData.value.find(
    (cat) => cat.title === activeCategory.value,
  );
  return category?.value ?? [];
});

// переключение вопроса
const toggle = (title: string) => {
  expandedTitle.value = expandedTitle.value === title ? null : title;
};

const isExpanded = (title: string) => expandedTitle.value === title;

// смена категории
const setActiveCategory = (title: string) => {
  activeCategory.value = title;
  expandedTitle.value = null;
};
</script>

<style scoped lang="scss">
$block: 'faq-desktop-content';

.#{$block} {
  display: none;

  @include desktop {
    display: flex;
    flex-direction: column;
  }

  &__container {
    display: flex;
    gap: 16px;
    width: 100%;
  }

  &__sidebar {
    width: 320px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__category-nav {
    padding: 12px;
    border-radius: 16px;
    cursor: pointer;
    user-select: none;
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    letter-spacing: 0.12px;
    background-color: color('white');

    &--active {
      border: 2px solid color('border-base-negative');
    }
  }

  &__content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__item {
    padding: 12px;
    border-radius: 16px;
    background-color: color('white');
    user-select: none;
  }

  &__item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    letter-spacing: 0.12px;
    color: color('base-color');
  }

  &__item-content {
    margin-top: 8px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }

  &__arrow-icon {
    height: 34px;
    width: 34px;
    border-radius: 50%;
    background-color: color('bg-base');
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.2s ease;

    &--active {
      transform: rotate(180deg);
    }
  }
}
</style>
