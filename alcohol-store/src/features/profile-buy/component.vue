<template>
  <div :class="b('')">
    <div :class="b('block')">
      <div :class="b('before-line')">
        <div :class="b('order')">
          <span :class="b('bold-text')"> Ваш заказ </span>
          <span :class="b('secondary-text')">{{ productCountText }}</span>
        </div>

        <div v-if="totals.totalDiscount" :class="b('discount')">
          Скидки на товары
          <span :class="b('bold-text-little')">{{ discountText }}</span>
        </div>

        <div :class="b('delivery-price')">
          Самовывоз из магазина
          <span>Бесплатно</span>
        </div>
      </div>

      <div :class="b('line')" />

      <div :class="b('total')">
        Итого
        <span>{{ totalPriceText }}</span>
      </div>

      <UiButton
        :size="BtnSizes.Expends"
        :is-loading="isAddsToCart"
        name="Повторить заказ"
        @click="repeatOrder"
      />
    </div>
    <div :class="b('block')">
      <span :class="b('bold-text')">У вас есть вопросы по заказу?</span>
      <p :class="b('secondary-text')">
        Пожалуйста свяжитесь с нами по номеру телефона
        <a :href="phoneLink" :class="[b('bold-text-little'), b('link')]">
          +{{ getPhone() }}
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import type {
  OrderDetailsItem,
  OrderTotals,
} from '~/entities/orders/model/server-model.ts';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';
import { TOTAL_PRODUCT_LOCALE } from '~/shared/config/locale.ts';
import { formatCurrency } from '~/shared/lib/formatter/currency.ts';
import getPhone from '~/entities/common/phones/composables/get-phone.ts';
import { useCartStore } from '~/entities/cart/store.ts';
import { OrderItemType } from '~/entities/checkout/model/server-model.ts';
import { routerName } from '~/router';

const cartStore = useCartStore();

const props = defineProps<{
  totals: OrderTotals;
  productDetails: OrderDetailsItem[];
}>();

const isAddsToCart = ref<boolean>(false);

const productCountText = computed<string>(
  () =>
    `${props.totals.totalProductsCount ?? 0} ${declensionOfNum(props.totals.totalProductsCount ?? 0, TOTAL_PRODUCT_LOCALE)}`,
);

const discountText = computed<string>(
  () => `- ${formatCurrency(props.totals.totalDiscount ?? 0)}`,
);

const totalPriceText = computed<string>(() =>
  formatCurrency(props.totals.totalPrice ?? 0),
);

const phoneLink = computed<string>(
  () => `tel:+${getPhone().replace(/\D+/g, '')}`,
);

async function repeatOrder() {
  isAddsToCart.value = true;

  await Promise.all(
    props.productDetails.reduce((acc: Promise<void>[], detail) => {
      const { productId } = detail?.product ?? {};

      if (productId && detail.quantity) {
        acc.push(
          cartStore.changeCount(
            productId,
            detail.quantity,
            OrderItemType.PRODUCT,
          ),
        );
      }

      return acc;
    }, []),
  );

  isAddsToCart.value = false;
  await navigateTo({ name: routerName.CART });
}

const { b } = useStyle('profile-buy');
</script>

<style lang="scss">
$block: 'profile-buy';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    border-radius: 16px;
    background-color: color('light-grey');
    padding: 20px;
    gap: 16px;

    @include desktop {
      padding: 24px;
      gap: 20px;
      width: 432px;
    }
  }

  &__before-line {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  &__secondary-text {
    color: color('dark-grey');
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    font-size: 14px;

    @include tablet {
      font-size: 16px;
    }
  }

  &__order,
  &__discount,
  &__delivery-price,
  &__total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-style: normal;
    font-weight: 500;
    letter-spacing: 0.16px;
    font-size: 14px;
    line-height: 130%; /* 18.2px */

    @include tablet {
      line-height: 140%; /* 22.4px */
      font-size: 16px;
    }
  }

  &__total {
    font-size: 22px;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      font-size: 24px;
    }
  }

  &__line {
    width: 100%;
    height: 1px;
    background-color: color('grey-line');
  }

  &__bold-text,
  &__bold-text-little {
    color: color('text-pr');
    font-weight: 600;
    line-height: 120%; /* 21.6px */

    @include tablet {
      line-height: 140%; /* 25.2px */
    }
  }

  &__bold-text {
    font-size: 16px;

    @include tablet {
      font-size: 18px;
    }
  }

  &__bold-text-little {
    font-size: 14px;

    @include tablet {
      font-size: 16px;
    }
  }

  &__link {
    text-decoration: none;
  }
}
</style>
