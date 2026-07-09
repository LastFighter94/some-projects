<template>
  <div :class="b()">
    <PageHeaderSection name="Частые вопросы" />

    <div v-if="isCategoryView" :class="b('sidebar')">
      <div
        v-for="category in faqData"
        :key="category.title"
        :class="b('category-nav')"
        @click="selectCategory(category.title)"
      >
        {{ category.title }}

        <div :class="b('arrow-icon')">
          <SvgIcon name="svgArrowDown" />
        </div>
      </div>
    </div>

    <div v-else :class="b('sidebar')">
      <div :class="b('back')" @click="goBack">← Назад</div>

      <div
        v-for="item in activeCategoryItems"
        :key="item.title"
        :class="b('category-nav', { answer: true })"
        @click="toggleItem(item.title)"
      >
        <div>{{ item.title }}</div>

        <div v-if="activeItem === item.title" :class="b('item-content')">
          {{ item.value }}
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
const activeItem = ref<string | null>(null);

// данные
const faqData = computed<FaqCategory[]>(() => faqMock);

// элементы активной категории
const activeCategoryItems = computed<FaqItem[]>(() => {
  const category = faqData.value.find(
    (cat) => cat.title === activeCategory.value,
  );
  return category?.value ?? [];
});

const isCategoryView = ref(true);

const selectCategory = (title: string) => {
  activeCategory.value = title;
  isCategoryView.value = false;
};

const goBack = () => {
  isCategoryView.value = true;
  activeItem.value = null;
};

const toggleItem = (title: string) => {
  activeItem.value = activeItem.value === title ? null : title;
};
</script>

<style scoped lang="scss">
$block: 'faq-desktop-content';

.#{$block} {
  display: flex;
  flex-direction: column;

  @include desktop {
    display: none;
  }

  &__sidebar {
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
    display: flex;
    justify-content: space-between;
    align-items: center;

    &--answer {
      align-items: start;
      display: flex;
      flex-direction: column;
      font-weight: 500;
      word-break: break-all;
    }
  }

  &__arrow-icon {
    height: 34px;
    width: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: transform 0.2s ease;
    transform: rotate(-90deg);

    &--active {
      transform: rotate(180deg);
    }
  }

  &__back {
    padding: 12px;
    border-radius: 16px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
  }

  &__item-content {
    margin-top: 8px;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }
}
</style>
