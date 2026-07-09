<template>
  <div :class="b(true)">
    <div v-if="storeProduct" :class="b('product')">
      <ProductImage
        :poster="storeProduct.mainImage"
        :size="ProductImageSizes.XS"
        :class="b('product-img')"
      />

      <div :class="b('products-right')">
        <div :class="b('product-description')">
          <p :class="b('product-name')">
            {{ storeProduct.name }}
          </p>
          <p
            v-for="(group, index) in shippingGroups"
            :key="index"
            :class="
              b('delivery-time', {
                'more-one-day': Boolean(group.isMoreOneDay),
                'not-available': Boolean(group.isNotAvailable),
              })
            "
          >
            {{ group.label }}
          </p>
        </div>
        <div :class="b('total')">
          <FormCounter
            button-class="background-grey"
            icon-height="16"
            icon-width="16"
            :text="count"
            :price-per-item="pricePerItem"
            :show-total-price="false"
            @add="add"
            @remove="remove"
          />

          <p v-if="totalPrice" :class="b('price')">
            {{ totalPrice }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { FormCounter } from '@/shared/ui/form/counter';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import {
  CheckoutPharmacyWithProducts,
  OrderItemType,
} from '@/entities/checkout';
import { formatCurrency } from '@/shared/lib/formatter';
import { CheckoutMapProductEvents } from '@/pages/checkout/components/checkout-delivery/checkout-map/product/model.ts';

const emit = defineEmits(Object.values(CheckoutMapProductEvents));

const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
  pharmacy: {
    type: Object as PropType<CheckoutPharmacyWithProducts>,
    required: true,
  },
  itemType: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.PRODUCT,
  },
});

const checkoutStore = useCheckoutStore();

const { b } = useStyle('checkout-map-product');

const storeProduct = computed(() => {
  return checkoutStore.getItemById(props.productId);
});

const count = computed(() => {
  return String(checkoutStore.productIdsQuantity[props.productId] || 0);
});

const pricePerItem = computed(() => {
  return Number(storeProduct.value?.price.price);
});

const totalPrice = computed(() => {
  return formatCurrency(pricePerItem.value * Number(count.value));
});

// попробуем рассчитать шиппинг группы
const shippingGroups = computed(() => {
  const product = props.pharmacy?.products.find(
    (pr) => pr.productId === props.productId,
  );

  if (product && product.groups) {
    return product.groups || [];
  }

  return [];
});

function add(): void {
  emit(CheckoutMapProductEvents.add, {
    productId: props.productId,
    itemType: props.itemType,
  });
}

function remove(): void {
  emit(CheckoutMapProductEvents.remove, {
    productId: props.productId,
    itemType: props.itemType,
  });
}
</script>

<style scoped lang="scss">
$block: 'checkout-map-product';

.#{$block} {
  &__product {
    display: flex;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__products-right {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  &__product-description {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__delivery-time {
    @include fontCapture();
    color: color(green-txt);

    &--more-one-day {
      color: color(orange-txt);
    }

    &--not-available {
      color: #ee2c2c;
    }
  }

  &__product-img {
    width: 80px;
    height: 80px;
  }

  &__product-name {
    @include fontBoldCapture;
  }

  &__total {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__price {
    @include fontBoldRegular;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
