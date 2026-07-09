<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('top-left')">
        <NuxtLink :class="b('info-section')" :to="link">
          <p :class="b('order-id')">
            <template v-if="order.number">Заказ № {{ order.number }}</template>
            <span v-if="shortDate" :class="b('date')">
              &nbsp;от {{ shortDate }}
            </span>
          </p>
          <SvgIcon :class="b('arrow-icon')" name="arrowRight" />
        </NuxtLink>
        <OrderStatusBlock v-if="order.status" :status="order.status" />
      </div>
      <div :class="b('top-right')">
        <p v-if="order.sum" :class="b('price')">
          {{ formatCurrency(order.sum) }}
        </p>
        <p :class="b('count')">
          {{ productCount }}
          {{ declensionOfNum(productCount, TOTAL_PRODUCT_LOCALE) }}
        </p>
      </div>
    </div>

    <div :class="b('center')">
      <div :class="b('center-top')">
        <div :class="b('center-address')">
          <p v-if="order.address" :class="b('address')">
            {{ order.address }}
          </p>
          <p v-if="longDate" :class="b('date')">{{ longDate }}</p>
        </div>

        <div v-if="legalEntity" :class="b('legal-entity-info')" class="desktop">
          <p :class="b('legal-entity-info-text')">
            Пожалуйста, оплатите заказ в течение
            <span :class="b('purple-text')">44:59</span> минут, иначе он будет
            отменён
          </p>
        </div>
      </div>

      <AlcoholGallery
        :class="b('gallery')"
        :products="products"
        :max-visible-products-count="4"
        variant="primary"
      />

      <div v-if="legalEntity" :class="b('legal-entity-info')" class="mobile">
        <p :class="b('legal-entity-info-text')">
          Пожалуйста, оплатите заказ в течение
          <span :class="b('purple-text')">44:59</span> минут, иначе он будет
          отменён
        </p>
      </div>
    </div>

    <div :class="b('bottom')">
      <UiButton
        v-if="legalEntity"
        :class="b('pay-order')"
        :size="BtnSizes.VerySlim"
        name="Оплатить заказ"
      />
      <UiButton
        v-else
        :class="b('button')"
        name="Повторить заказ"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
        @click="onRepeatOrder"
      />
      <NuxtLink :class="b('link')" :to="link">
        <ButtonLink
          :class="b('order-info-icon')"
          name="Детали заказа"
          icon="arrowRight"
          :icon-position="IconPositions.Right"
        />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { AlcoholGallery } from '~/features/alcohol-gallery';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import { IconPositions } from '~/shared/ui/ui-button/button-link/model';
import type { IAlcoholGallery } from '~/features/alcohol-gallery/model';
import { routerName } from '~/router/model.ts';
import { useStyle } from '~/shared/lib/style';
import { OrderItemType } from '~/entities/checkout/model/server-model';
import { useCartStore } from '~/entities/cart/store';
import type { OrderSearchDto } from '~/entities/orders/model/server-model.ts';
import { formatCurrency } from '~/shared/lib/formatter/currency.ts';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';
import { TOTAL_PRODUCT_LOCALE } from '~/shared/config/locale.ts';
import { OrderStatusBlock } from '~/features/order-status-block';

const cartStore = useCartStore();
const legalEntity = false;
const products: IAlcoholGallery[] = [];
const productCount = computed(() => products.length);

const props = defineProps<{
  order: OrderSearchDto;
}>();

const shortDate = computed(() =>
  new Date(props.order.createdAt).toLocaleDateString(),
);
const longDate = computed(() =>
  new Date(props.order.createdAt).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }),
);

const link = computed(() => ({
  name: routerName.MY_ORDERS_ID,
  params: { id: props.order.id },
}));

function onRepeatOrder() {
  cartStore.changeCount(
    '4750452d-ecad-4561-8f0b-f2c35818d234',
    1,
    OrderItemType.PRODUCT,
  );
}

const { b } = useStyle('my-orders-card');
</script>

<style scoped lang="scss">
$block: 'my-orders-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid color(low-grey);
  background-color: color(white);

  @include small-desktop {
    padding: 24px;
  }

  &__top {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  &__info-section {
    text-decoration: none;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__order-id {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__date {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    margin-top: 6px;
  }

  &__arrow-icon {
    color: color(amethyst-purple);

    @include small-desktop {
      display: none;
    }
  }

  &__top-right {
    margin-top: 10px;
    display: flex;
    gap: 6px;

    @include small-desktop {
      margin-top: 0;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
  }

  &__price {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__count {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__address {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__center {
    margin-top: 16px;

    @include small-desktop {
      display: flex;
      justify-content: space-between;
    }
  }

  &__date {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__legal-entity-info {
    display: none;
    margin-top: 16px;

    &-text {
      color: color(dark-violet);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;

      @include small-desktop {
        max-width: 393px;
      }
    }
  }

  &__purple-text {
    color: color(amethyst-purple);
  }

  &__bottom {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
  }

  &__pay-order {
    width: 100%;
    height: 40px;

    @include small-desktop {
      width: max-content;
      height: 44px;
    }
  }

  &__button {
    width: 100%;
    height: 40px;

    @include small-desktop {
      width: max-content;
      height: 44px;
    }
  }

  &__order-info-icon {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__link {
    text-decoration: none;
  }
}

.desktop {
  display: none;
  margin-top: 50px;

  @include small-desktop {
    display: block;
  }
}

.mobile {
  display: block;
  @include small-desktop {
    display: none;
  }
}
</style>
