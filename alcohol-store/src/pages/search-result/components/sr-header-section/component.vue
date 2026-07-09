<template>
  <div v-if="searchQuery" :class="b()">
    <UiSkeleton v-if="isLoading" max-width="680px" height="46px" />
    <h2 v-else :class="b('title')">{{ title }}</h2>
    <div v-if="!hasProducts" :class="b('text')">
      <p>
        К сожалению, мы не нашли ничего по вашему запросу
        <template v-if="searchQuery && !isLoading">
          «<span :class="b('query')">{{ searchQuery }}</span
          >».
        </template>
      </p>
      <p>
        Попробуйте сформулировать его иначе, или воспользуйтесь нашими
        предложениями.
      </p>
      <div v-if="suggestionsByCategory.length" :class="b('suggestions')">
        <UiCustomChip
          v-for="(suggestion, index) in suggestionsByCategory"
          :key="index"
          :text="suggestion.name"
          :link="suggestion.url"
          icon-name="search"
          icon-width="16"
          icon-height="16"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';
import { TOTAL_PRODUCT_LOCALE } from '~/shared/config/locale.ts';
import type { ProductSuggests } from '~/entities/product/model/product.ts';
import { UiCustomChip } from '~/shared/ui/custom-chip';
import { routerName } from '~/router';
import { UiSkeleton } from '~/shared/ui/skeleton';

const { b } = useStyle('header-section');

const props = defineProps<{
  searchQuery: string;
  productCount: number | null;
  suggestions: ProductSuggests | null;
  isLoading: boolean;
}>();

const hasProducts = computed(
  () => props.productCount && props.productCount > 0,
);

const suggestionsByCategory = computed(() =>
  (props.suggestions?.categories ?? []).map((category) => ({
    name: category.name,
    url: { name: routerName.CATALOG_BY_CATEGORY, params: { id: category.url } },
  })),
);

const productsFound = computed(() =>
  props.productCount
    ? declensionOfNum(props.productCount, TOTAL_PRODUCT_LOCALE)
    : '',
);

const title = computed(() => {
  if (!hasProducts.value) return 'Ничего не найдено';

  return `По запросу «${props.searchQuery}» найдено ${props.productCount} ${productsFound.value}`;
});
</script>

<style scoped lang="scss">
$block: 'header-section';

.#{$block} {
  margin: 20px 0 40px;
  color: color(text-pr);

  &__title {
    @include font(h2);
  }

  &__text {
    color: color(dark-grey);
    margin-top: 16px;
    @include font(bodyMed);
  }

  &__query {
    color: color(text-pr);
    @include font(bodySemiBold);
  }

  &__suggestions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 25px;
  }
}
</style>
