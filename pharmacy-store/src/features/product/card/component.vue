<template>
  <ProductCardRow v-if="isRow && data" v-bind="data" />
  <ProductCardTile v-else v-bind="productCardTileData" />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import {
  ProductCardData,
  ProductCardDeliveryType,
  ProductCardRowProps,
  ProductCardTileProps,
  ProductCardType,
} from './model';
import ProductCardRow from './row/component.vue';
import ProductCardTile from './tile/component.vue';
import { THEME } from '@/shared/lib/theme';

const props = defineProps({
  type: {
    type: String as PropType<ProductCardType>,
    validator: (val: ProductCardType) =>
      Object.values(ProductCardType).includes(val),
    default: ProductCardType.ROW,
  },
  data: {
    type: Object as PropType<ProductCardData | null>,
    default: () => null,
  },
});

const isRow = computed(() => props.type === ProductCardType.ROW);
const get = {
  arr: <T,>(v?: T[]) => v || [],
  str: (v?: string) => v || '',
  num: (v?: number) => v || 0,
  bool: (v?: boolean) => (typeof v === 'boolean' ? v : false),
};
const productCardTileData = computed<ProductCardTileProps>(() => {
  const v = props.data;
  const theme366 =
    v?.themeProps &&
    THEME.THIRTY_SIX_SIX in v.themeProps &&
    v.themeProps[THEME.THIRTY_SIX_SIX]
      ? v.themeProps[THEME.THIRTY_SIX_SIX]
      : null;
  const themeGz =
    v?.themeProps && THEME.GZ in v.themeProps && v.themeProps[THEME.GZ]
      ? v.themeProps[THEME.GZ]
      : null;

  const chips = get.arr(v?.chips);

  const rowProps: ProductCardRowProps = {
    chips: get.arr(chips),
    poster: v?.poster,
    title: get.str(v?.title),
    list: get.arr(v?.description),
    price: get.num(v?.price?.value),
    priceType: v?.price?.type,
    discountedPrice: get.num(v?.price?.discount?.byNum),
    discountPercent: get.num(v?.price?.discount?.byPercent),
    bonus: get.num(v?.purchaseProps?.bonus),
    isQuickPurchaseAllowed: get.bool(v?.purchaseProps?.isQuickPurchaseAllowed),
    isDesktop: true,
  };

  if (themeGz) {
    rowProps.themeGz = {
      deliveryType: themeGz.deliveryType,
      priceCheaper: themeGz.cheapestPrice,
    };
  }

  const tileProps: ProductCardTileProps = {
    ...rowProps,
    deliveryType: themeGz?.deliveryType || ProductCardDeliveryType.PICKUP,
    priceCheaper: themeGz?.cheapestPrice,
  };

  return tileProps;
});
</script>

<style scoped lang="scss"></style>
