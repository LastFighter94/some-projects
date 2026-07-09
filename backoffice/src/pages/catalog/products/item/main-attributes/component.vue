<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <template v-if="!isLoading">
      <!--Основные атрибуты-->
      <uiCollapse
        v-if="mainAttributes.length"
        force-show
        label="Основные атрибуты"
        :class="b('attributes-collapse')"
      >
        <ProductAttributesForm
          v-if="mainAttributes.length"
          :attributes="mainAttributes"
          :disabled="productStore.isFormDisabled"
        />
      </uiCollapse>

      <!-- Группы атрибутов -->
      <uiCollapse
        v-for="categoryAttribute in categoryAttributes"
        :key="categoryAttribute.id"
        force-show
        :label="categoryAttribute.name"
        :class="b('attributes-collapse')"
      >
        <ProductAttributesForm
          :attributes="categoryAttribute.attributes"
          :disabled="productStore.isFormDisabled"
        />
      </uiCollapse>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useMainAttributesStore } from '@/pages/catalog/products/item/store/mainAttributes.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { useStyle } from '@/utils/style.ts';
import { uiCollapse } from '@/components/ui/collapse';
import { useProductItemStore } from '@/pages/catalog/products/item/store';
import { ProductAttributesForm } from '@/pages/catalog/products/item/main-attributes/attributes-form';

const { b } = useStyle('product-main-attributes');

const mainAttributesStore = useMainAttributesStore();
const productStore = useProductItemStore();

const isLoading = ref(false);

const mainAttributes = computed(() => {
  return mainAttributesStore.mainAttributes;
});

const categoryAttributes = computed(() => {
  return mainAttributesStore.categoryAttributes || [];
});
</script>

<style scoped lang="scss">
.product-main-attributes {
  position: relative;
  margin-top: -22px;
  margin-left: -20px;
  margin-right: calc(-20px + var(--scroll-width));

  &__attributes-collapse {
    padding: 0 20px 20px;
  }
}
</style>
