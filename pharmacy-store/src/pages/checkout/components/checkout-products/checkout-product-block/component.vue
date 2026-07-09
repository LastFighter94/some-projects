<template>
  <div
    v-if="block.items.length"
    :id="
      block.isPickupAnotherDay ? `products-group-with-pickup-another-day` : ''
    "
    :class="b(true)"
  >
    <div :class="b('products-head')">
      <p :class="b('products-title', { highlight: block.isPickupAnotherDay })">
        {{ block.name }}
      </p>
      <p :class="b('products-amount')">
        {{ block.quantity }} {{ $t('checkout.countName') }}
      </p>
    </div>
    <div
      v-if="block.cantPickupGroup || block.cantDeliveryGroup"
      :class="b('cant-pickup')"
    >
      Сохраним товары в корзине после оформления заказа. Вы сможете заказать их
      позже.
    </div>
    <div>
      <div
        v-for="(product, index) in products"
        :key="product.url"
        :class="b('product-card-block')"
      >
        <CheckoutProductCard
          v-bind="product"
          :is-recipe="product.prescription"
          :position="index + 1"
          :class="b('product-card')"
        />

        <UiSkeleton v-if="isBundleLoading" height="220px" />

        <ProductsBundleSwiper
          v-else-if="bundles?.[product.id]?.length"
          :bundles="bundles?.[product.id]"
          :product-id="product.id"
        />
      </div>
    </div>
    <div ref="scrollToHead" />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue/dist/vue';
import { computed, ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import CheckoutProductCard from '@/pages/checkout/components/checkout-products/checkout-product-card';
import ProductsBundleSwiper from '@/features/bundle/products-bundle-swiper';
import { CheckoutShippingGroup, ShippingGroupType } from '@/entities/checkout';
import { deliveryLabel, noHomeDeliveryLabel } from '@/shared/config';
import { GetBundlesByProductIdsRespone, productApi } from '@/entities/product';
import { useCheckoutStore } from '@/entities/checkout/store';
import { serverLog } from '@/shared/lib/server-log.ts';

const scrollToHead = ref<HTMLElement | null>(null);
const isBundleLoading = ref(false);
const bundles = ref<GetBundlesByProductIdsRespone | null>();

const props = defineProps({
  block: {
    type: Object as PropType<CheckoutShippingGroup>,
    required: true,
  },
});

const checkoutStore = useCheckoutStore();

const products = computed(() => {
  props.block.items.forEach((product) => {
    if (product.deliveryAvailable) {
      product.labels.unshift(deliveryLabel);
    }

    if (product.prescription) {
      product.labels.unshift(noHomeDeliveryLabel);
    }
  });
  return props.block.items;
});

function scrollToHeadFn() {
  scrollToHead.value?.scrollIntoView({ behavior: 'smooth' });
}

async function fetchBundles() {
  try {
    isBundleLoading.value = true;

    const ids = products.value.map((item) => item.id);
    const shippingGroup = checkoutStore.state.shippingGroups.find((group) =>
      group.items.some((product) => ids.includes(product.id)),
    );

    const shippingMethod =
      shippingGroup?.groupType !== ShippingGroupType.UNALLOCATED
        ? shippingGroup?.groupType
        : undefined;

    const productWithBundles = await productApi.getBundlesByProductIds({
      ids,
      shippingMethod,
      storeId: checkoutStore.state.storeId,
    });

    bundles.value = productWithBundles;
  } catch (error) {
    serverLog(error, true);
  } finally {
    isBundleLoading.value = false;
  }
}

onMounted(() => {
  fetchBundles();
});

watch(() => checkoutStore.state?.storeId, fetchBundles);

defineExpose({
  scrollToHead: scrollToHeadFn,
});

const { b } = useStyle('checkout-product-block');
</script>

<style scoped lang="scss">
$block: 'checkout-product-block';

.#{$block} {
  &__products-head {
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    padding: 8px 16px;
    background: color(grey-wild-sand);
    margin-top: 20px;

    @include tablet {
      margin-top: 24px;
    }
  }

  &__products-title {
    padding: 0 7px;
    @include fontRegular;

    @include tablet {
      @include fontBoldRegular;
    }

    &--highlight {
      background-color: #94e3f7;
      border-radius: 2px;
    }
  }

  &__products-amount {
    @include fontBoldRegular;
    color: color(grey-dim);
  }

  &__cant-pickup {
    @include fontCapture(20px);

    background-color: #ffecec;
    padding: 8px 12px;
    color: #212121;
    border-radius: 4px;
    margin-top: 16px;
  }

  &__product-card-block {
    border-bottom: 1px solid color(grey-concrete);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__cant-pickup {
      @include fontBoldRegular;
    }

    &__products-title {
      @include tablet {
        @include fontMedRegular;
      }
    }

    &__title {
      @include fontMedCapture;
      margin-bottom: 8px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
