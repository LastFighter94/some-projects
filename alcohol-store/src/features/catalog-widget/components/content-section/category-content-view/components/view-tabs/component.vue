<template>
  <div :class="b()">
    <UiTabs
      v-model:active-tab-index="selectedTab"
      :class="b('tab')"
      :usual-text="false"
      :tabs="TABS"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';

const { b } = useStyle('category-content-section');

type TabIndex = 0 | 1;
const TABS = ['fourSquares', 'twoRectangles'] as const;

const selectedTab = ref<TabIndex>(0);

const catalogWidgetStore = useCatalogWidgetStore();

watch(
  selectedTab,
  (value) => {
    if (value === 0) {
      catalogWidgetStore.isProductsGridDisplay = true;
    } else {
      catalogWidgetStore.isProductsGridDisplay = false;
    }
  },
  { deep: true, immediate: true },
);
</script>

<style scoped lang="scss">
$block: 'category-content-section';

.#{$block} {
  &__tab {
    width: 100px;
  }
}
</style>
