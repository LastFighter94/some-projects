<template>
  <div v-if="cartStore.totalQuantity" :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">
        {{ title }}
      </p>
      <div :class="b('actions')">
        <FormButton
          :style-type="ButtonStyle.BORDER"
          :size="ButtonSize.SMALL"
          :block="true"
          @click="openRemainingProducts"
        >
          {{ isProductsVisible ? 'Скрыть' : 'Показать' }}
        </FormButton>

        <FormButton :block="true" :size="ButtonSize.SMALL" @click="goCart">
          Оформить
        </FormButton>
      </div>
    </div>

    <div v-if="isProductsVisible" :class="b('products')">
      <OrderProduct366
        v-for="(order, index) in orderDetail"
        :key="index"
        :order="order"
        secondary-view
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { navigateTo } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { OrderProduct366 } from '@/pages/thanks-for-order/components/366/product';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { useCartStore } from '@/entities/cart';
import { routerPath } from '@/router';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import { CheckoutOrderDetail, CheckoutProduct } from '@/entities/checkout';

const { t, tm } = useI18n();
const checkoutStore = useCheckoutStore();
const cartStore = useCartStore();

const isProductsVisible = ref(true);
const title = computed(() =>
  t('thanksForOrder.leftInCart', {
    amount: `${cartStore.totalQuantity} ${declensionOfNum(
      cartStore.totalQuantity,
      tm('declensionWords.product'),
    )}`,
  }),
);
const orderDetail = computed<CheckoutOrderDetail[]>(() => {
  const products = checkoutStore.state.shippingGroups
    .map((group) => group.items)
    .flat()
    .reduce((acc: { [key: string]: CheckoutProduct }, item) => {
      if (acc[item.id]) {
        acc[item.id].quantity += item.quantity;
      } else {
        acc[item.id] = { ...item };
      }

      return acc;
    }, {});

  return Object.values(products).map(
    (product: CheckoutProduct) =>
      ({
        product,
        quantity: product.quantity,
        priceType: product.priceType,
        price: product.price?.price || 0,
        priceNoDiscount: product.price?.priceNoDiscount || 0,
        promoDiscount: 0,
        originalPrice: product.price?.price || 0,
      }) satisfies CheckoutOrderDetail,
  ) satisfies CheckoutOrderDetail[];
});

function openRemainingProducts() {
  isProductsVisible.value = !isProductsVisible.value;
}

function goCart() {
  navigateTo(routerPath.checkout());
}

onMounted(async () => {
  if (!checkoutStore.state.shippingGroups.length) {
    await checkoutStore.fetchInitialState();
  }
});

const { b } = useStyle('remaining-products');
</script>

<style scoped lang="scss">
$block: 'remaining-products';

.#{$block} {
  border-bottom: 1px solid color(grey-whisper);

  @include tablet {
    padding: 20px 32px;
    background: color(white-light);
    border-radius: 16px;
    border: none;
  }

  &__head {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__title {
    @include fontH4;
    font-weight: 700;
  }

  &__actions {
    display: flex;
    gap: 12px;
  }

  &__products {
    margin-top: 16px;
  }
}
</style>
