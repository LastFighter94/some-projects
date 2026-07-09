<template>
  <div :class="b(true)">
    <UiAccordion>
      <template #header>{{ getAccordionHeaderText }}</template>
      <div v-if="visibleOffers && visibleOffers.length" :class="b('list')">
        <UiOfferPrice
          v-for="(offer, index) in visibleOffers"
          :key="index"
          :offer="offer"
          :is-selected="isSelectedOffer === offer"
          @click="handleChangePrice(offer.type)"
        />
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { UiOfferPrice } from '@/shared/ui/offer-price';
import {
  ProductFirstSectionEventNames,
  ProductFirstSectionEvents,
  ProductOffer,
  Stocks,
} from '@/pages/product-id/model';
import {
  ProductExpirationDate,
  ProductExpirationDateType,
  ProductPriceDto,
} from '@/entities/product';
import { StoreQuantity } from '@/entities/stores';
import { OrderItemType } from '@/entities/checkout';
import { useCartStore } from '@/entities/cart';

const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  stocks: {
    type: Array as PropType<Stocks[]>,
    default: () => [],
  },
  allowedPrices: {
    type: Array as PropType<ProductPriceDto[]>,
    default: () => [],
  },
  selectedPrice: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
  stock: {
    type: Object as PropType<StoreQuantity | null>,
    default: () => null,
  },
  prices: {
    type: Array as PropType<ProductOffer[]>,
    default: () => [],
  },
  type: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.PRODUCT,
  },
});

const emit = defineEmits<ProductFirstSectionEvents>();

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const cartStore = useCartStore();
const { count, isLoading } = cartStore.useButtons({
  id: props.id,
  itemType: props.type,
});

const visibleOffers = computed(() => {
  if (count.value) {
    return props.prices.filter(
      (price) => price.type === ProductExpirationDateType.CUSTOMER,
    );
  }

  return props.prices;
});

// const offers = computed<ProductOffer[]>(() => {
//   const { allowedPrices, stocks } = props;
//
//   return allowedPrices
//     .sort(
//       (a, b) =>
//         (a.type === ProductExpirationDateType.CUSTOMER ? -1 : 1) -
//         (b.type === ProductExpirationDateType.CUSTOMER ? -1 : 1),
//     )
//     .map((item) => {
//       const stock = stocks.find((stock) => stock.type === item.type);
//
//       return {
//         storesQty: stock?.storesQty,
//         price: item.price,
//         type: item.type,
//         shelfLife: ProductExpirationDate[item.type],
//       };
//     })
//     .filter((offer) => offer.storesQty);
// });

const isSelectedOffer = computed<ProductOffer | null>(() => {
  return (
    props.prices.find((offer) => offer.price === props.selectedPrice?.price) ||
    null
  );
});

const handleChangePrice = (type: ProductExpirationDateType) => {
  const allowedPrice = props.allowedPrices.find((price) => price.type === type);

  if (allowedPrice) {
    emit(ProductFirstSectionEventNames.CHANGE_SELECTED_PRICE, allowedPrice);
  }
};

const getAccordionHeaderText = computed(() => {
  return isGzTheme ? 'Выгодное предложение' : 'Купить дешевле';
});

const { b } = useStyle('product-special-offer');
</script>

<style scoped lang="scss">
$block: product-special-offer;
.#{$block} {
  :deep(.ui-accordion__body) {
    padding: 10px 0;
  }

  &__list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
}

.#{$block}--theme--gz {
  :deep(.ui-accordion__header) {
    background-color: color(primary-light-2);
  }
}

.#{$block}--theme--366 {
  :deep(.ui-accordion__body) {
    padding: 16px 24px;
  }

  :deep(.ui-accordion__header) {
    background-color: #ecf4fa;
    padding: 12px;

    @include small-tablet {
      border-radius: 15px 15px 0 0;
      padding: 12px 16px;
    }

    @include small-desktop {
      padding: 12px;
    }

    @include over-desktop {
      padding: 12px 24px;
    }
  }

  .#{$block} {
    &__list {
      gap: 8px;
    }
  }
}
</style>
