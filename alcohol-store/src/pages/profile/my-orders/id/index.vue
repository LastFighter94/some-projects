<template>
  <div v-if="order" :class="b()">
    <NuxtLink :class="b('link')" :to="currentPages[routerName.MY_ORDERS]">
      <ButtonLink
        name="К списку заказов"
        icon="arrowLeft"
        :icon-position="IconPositions.Left"
      />
    </NuxtLink>

    <div v-if="order.number || order.status" :class="b('head')">
      <p v-if="order.number" :class="b('order-id')">
        Заказ №{{ order.number }}
      </p>
      <OrderStatusBlock v-if="order.status" :status="order.status" />
    </div>

    <div :class="b('wrapper')">
      <div :class="b('wrapper-left')">
        <PickupInfo
          v-if="order.pickupDetails"
          :details="order.pickupDetails"
          :shipping-time="order.shippingTime"
          :storage-period="order.storagePeriod"
          :status-code="order.status?.code"
          :modified-at="order.modifiedAt"
          :class="b('pickup-info')"
        />

        <UserInfo
          v-if="order.customer"
          :customer="order.customer"
          :class="b('user-info')"
          class="desktop"
        />
        <LegalEntityInfo v-if="legalEntityPage" class="desktop" />

        <div
          v-if="products"
          :class="b('products-block', { opened: isAllVisible })"
        >
          <div :class="b('row')">
            <p :class="b('order-summary')">Состав заказа</p>
            <p :class="b('product-count')">
              {{ productCountText }}
            </p>
          </div>
          <CartProductCard
            v-for="(item, i) in products"
            :key="i"
            :class="b('card')"
            :image-url="item.product?.mainImage"
            :country="item.product?.country"
            :name="item.product?.name"
            :count="item.quantity"
            :single-price="item.price"
            full-width
          />
        </div>
        <p
          v-if="productCount > 5"
          :class="b('show-all')"
          @click="toggleAllVisible"
        >
          {{ currentText }}
          <component
            :is="SvgIcons.arrowRight"
            v-if="!isAllVisible"
            :class="b('arrow-icon')"
          />
        </p>
      </div>
      <div :class="b('wrapper-right')">
        <ProfileBuy
          v-if="commonDetails?.totals"
          :product-details="products ?? []"
          :totals="commonDetails.totals"
          :class="b('total-price')"
        />
      </div>
      <UserInfo
        v-if="order.customer"
        :customer="order.customer"
        :class="b('user-info')"
        class="mobile"
      />
      <LegalEntityInfo v-if="legalEntityPage" class="mobile" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import { IconPositions } from '~/shared/ui/ui-button/button-link/model';
import { PickupInfo } from '~/features/pickup-info';
import { UserInfo } from '~/features/user-info';
import { LegalEntityInfo } from '~/features/legal-entity-info';
import { CartProductCard } from '~/features/cart-product-card';
import { ProfileBuy } from '~/features/profile-buy';
import { SvgIcons } from '~/shared/ui/svg/model';
import { currentPages, routerName } from '~/router/model.ts';
import { useStyle } from '~/shared/lib/style';
import { type OrderClientDto } from '~/entities/orders/model/server-model.ts';
import { orderEndpoints } from '~/entities/orders/api.ts';
import { getQueryValue } from '~/router';
import { OrderStatusBlock } from '~/features/order-status-block';
import { TOTAL_PRODUCT_LOCALE } from '~/shared/config/locale.ts';
import declensionOfNum from '~/shared/lib/declension-of-num.ts';

const route = useRoute();

const orderId = getQueryValue('string', route.params.id);

const legalEntityPage = ref(false);
const isAllVisible = ref(false);
const order = ref<OrderClientDto | null>(null);

const commonDetails = computed(() =>
  order.value?.details?.find((v) => !!v.actual),
);
const products = computed(() => commonDetails.value?.items);
const productCount = computed<number>(
  () => commonDetails.value?.totals?.totalProductsCount ?? 0,
);
const productCountText = computed<string>(
  () =>
    `${productCount.value} ${declensionOfNum(productCount.value, TOTAL_PRODUCT_LOCALE)}`,
);
const currentText = computed(() => {
  return isAllVisible.value ? 'Скрыть' : 'Показать все';
});

function toggleAllVisible() {
  isAllVisible.value = !isAllVisible.value;
}

onMounted(async () => {
  try {
    order.value = await getOrder(orderId);
  } catch (error) {
    showError({
      statusCode: 404,
      statusMessage: 'My Order Id Page Not Found',
      data: {
        error,
      },
    });
  }
});

async function getOrder(id: string) {
  const { data } = await orderEndpoints.getOrder(id);

  return data;
}

const { b } = useStyle('my-order');
</script>

<style scoped lang="scss">
$block: 'my-order';

.#{$block} {
  flex-grow: 1;

  &__link {
    text-decoration: none;
  }

  &__head {
    margin-top: 20px;
    @include small-desktop {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }

  &__order-id {
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__products-block {
    margin-top: 29px;
    max-height: 508px;
    overflow: hidden;

    @include tablet {
      margin-top: 60px;
      max-height: 695px;
    }

    &--opened {
      max-height: unset;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 4px;
  }

  &__order-summary {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__product-count {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
    }
  }

  &__card {
    border-bottom: 1px solid color(grey-line);

    &:last-child {
      border-bottom: none;
    }
  }

  &__show-all {
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__arrow-icon {
    transform: rotate(90deg);
  }

  &__wrapper {
    @include desktop {
      display: flex;
      gap: 40px;
    }
  }

  &__pickup-info {
    margin-top: 24px;

    @include small-desktop {
      margin-top: 32px;
    }
  }

  &__user-info {
    margin-top: 28px;
    @include small-desktop {
      margin-top: 30px;
    }
  }

  &__total-price {
    margin-top: 28px;

    @include desktop {
      position: sticky;
      top: 90px;
      right: 236px;
    }
  }
}

.desktop {
  display: none;
  @include small-desktop {
    display: block;
  }
}

.mobile {
  @include small-desktop {
    display: none;
  }
}
</style>
