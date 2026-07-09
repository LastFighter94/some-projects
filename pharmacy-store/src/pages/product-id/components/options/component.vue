<template>
  <div :class="b(true)">
    <ProductPrescription v-if="recipeChip" :chip="recipeChip" />
    <ProductPromotion v-if="promo?.value" :promo="promo" />
    <template v-if="options && options.length">
      <div
        v-for="(section, i) in options"
        :key="section.sectionName + i"
        :class="b('row')"
      >
        <p :class="b('row-title')">{{ section.sectionName }}</p>
        <div
          v-if="section.optionList && section.optionList.length"
          :class="b('row-item')"
        >
          <template
            v-for="(optionItem, index) in section.optionList"
            :key="optionItem.name + index + section.sectionName"
          >
            <ProductChip
              v-if="optionItem.active"
              :type="ProductChipType.PRIMARY_OUTLINE"
              :label="optionItem.name"
            />
            <NuxtLink
              v-else-if="optionItem.id && !optionItem.disabled"
              :to="routerPath.productId(optionItem.id)"
            >
              <ProductChip
                :type="ProductChipType.OUTLINE"
                :label="optionItem.name"
                :class="b('row-link')"
              />
            </NuxtLink>
            <ProductChip
              v-else
              :type="
                optionItem.active
                  ? ProductChipType.PRIMARY_OUTLINE
                  : ProductChipType.OUTLINE
              "
              :label="optionItem.name"
              :class="b('row-link', { disabled: optionItem.disabled })"
            />
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { ProductPrescription } from '../prescription';
import { ProductPromotion } from '../promotion';
import { routerPath } from '@/router';
import {
  LabelDto,
  ProductIdOptions,
  ProductIdPageAttributeItem,
} from '@/entities/product';

defineProps({
  options: {
    type: Array as PropType<ProductIdOptions[]>,
    default: () => [],
  },
  recipeChip: {
    type: Object as PropType<LabelDto | null>,
    default: () => null,
  },
  promo: {
    type: Object as PropType<ProductIdPageAttributeItem | null>,
    default: () => null,
  },
});

const { b } = useStyle('product-options');
</script>

<style scoped lang="scss">
$block: product-options;

.#{$block} {
  margin: 10px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;

  @include tablet {
    margin: 12px 0;
    row-gap: 16px;
  }

  &__row {
    display: flex;
    flex-direction: column;
    row-gap: 8px;
  }
  &__row-title {
    display: flex;
    flex-direction: column;
    row-gap: 8px;
    font-size: 12px;
    line-height: 16px;
  }
  &__row-item {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  &__row-link {
    transition: 0.3s ease;

    &--disabled {
      cursor: not-allowed;
      opacity: 0.9;
      background-color: color(blue-gray-fon) !important;
      color: #898484 !important;
    }

    &:not(.#{$block}__row-link--disabled):hover {
      border-color: color(primary);
      color: color(primary);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__row-title {
      color: color(grey-dim);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__row-title {
      color: color(grey-dim);
      font-size: 14px;
      line-height: 20px;
      font-weight: 400;
    }
  }
}
</style>
