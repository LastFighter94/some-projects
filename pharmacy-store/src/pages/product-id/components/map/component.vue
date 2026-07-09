<template>
  <div id="product-availability" :class="b(true)">
    <UtilityIntersectionObserver @intersect="onIntersect">
      <h2 :class="b('title')" v-html="title" />
    </UtilityIntersectionObserver>
    <UiSkeleton v-if="!isReady" :class="b('skeleton')" />
    <ProductMapInner
      v-if="isReady"
      :pharmacies="pharmaciesList"
      :storehouses="storehouses"
      @ready="onReadyMap"
    />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref, computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { UiSkeleton } from '@/shared/ui/skeleton';
import {
  PharmacyInfoItem,
  PharmacyStorehouse,
  ProductExpirationDateType,
} from '@/entities/product/model';
import { useCityStore } from '@/entities/city/store.ts';
import { productApi, ProductPriceDto } from '@/entities/product';
import { PharmacyStock } from '@/entities/checkout';
import { shippingTimeHandler } from '@/entities/checkout/helpers/shipping-time-handler.ts';

const pharmacies = ref<Array<PharmacyInfoItem>>([]);
const storehouses = ref<Array<PharmacyStorehouse>>([]);

const ProductMapInner = defineAsyncComponent(
  () => import('./map-inner/component.vue'),
);

const props = defineProps({
  productName: {
    type: String,
    required: true,
  },
  productId: {
    type: String,
    default: '',
  },
  bundleId: {
    type: String,
    default: '',
  },
  selectedPrice: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const isReady = ref(false);

const cityStore = useCityStore();

const pharmaciesList = computed<Array<PharmacyInfoItem>>(() => {
  const selectedPriceType =
    props.selectedPrice?.type || ProductExpirationDateType.CUSTOMER;
  const selectedPrice = props.selectedPrice?.price || 0;

  let shippingTime: number | null = null;
  let shippingType = 'd';

  // так же соберем остатки со складов
  const storehousesCount = storehouses.value.reduce((acc, item) => {
    if (item.stock) {
      const stock = (item.stock as PharmacyStock) || {};

      const price = stock[selectedPriceType] || 0;

      acc += price;

      if (item.shippingTime) {
        const time = parseInt(item.shippingTime, 10);
        const type = item.shippingTime.replace(String(time), '');

        if (shippingTime === null || time < shippingTime) {
          shippingTime = time;
          shippingType = type;
        }
      }
    }

    return acc;
  }, 0);

  const list = pharmacies.value.map((pharmacy) => ({
    ...pharmacy,
    price: Number(selectedPrice),
    priceType: selectedPriceType,
    // доступно кол-во в аптеке
    stockCountToday: Number(pharmacy.stock?.[selectedPriceType] || 0),
    // доступно со складов
    stockCount: storehousesCount,
    // время доставки со склада
    shippingTime: shippingTime
      ? shippingTimeHandler(`${shippingTime}${shippingType}`)
      : '',
  })) as Array<PharmacyInfoItem>;

  return list.filter(
    (pharmacy) =>
      (pharmacy.stockCount || pharmacy.stockCountToday) && pharmacy.price > 0,
  );
});

const onIntersect = async () => {
  if (isReady.value) {
    return;
  }

  const res = await productApi.getPharmacies(
    props.productId,
    true,
    props.bundleId,
  );

  pharmacies.value = res.stores;
  storehouses.value = res.storehouses;

  isReady.value = true;
};

function onReadyMap() {
  // console.log('onReadyMap');
  //
  // setTimeout(async () => {
  //   const res = await productApi.getPharmacies(
  //     props.productId,
  //     true,
  //     props.bundleId,
  //   );
  //
  //   pharmacies.value = res.stores;
  //   storehouses.value = res.storehouses;
  // }, 500);
}

const { b } = useStyle('product-map-main-section');

const title = computed(() => {
  const theme = isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';

  return cityStore.formTitleWithCity(
    `Цены на ${props.productName} и наличие товара в аптеках ${theme}`,
    true,
  );
});
</script>

<style scoped lang="scss">
$block: product-map-main-section;

.#{$block} {
  &__skeleton {
    height: 514px;
    margin-top: 20px;
  }
}

.#{$block}--theme--gz {
  @include tablet {
    border: 1px solid color(grey-whisper);
    padding: 20px 32px;
  }
  .#{$block} {
    &__title {
      @include fontMedRegular;
      line-height: 24px;
      color: color(mine-shaft);
      margin-bottom: 16px;
      padding: 0 16px;

      @include small-desktop {
        @include fontMedH2;
        line-height: 30px;
        margin-bottom: 16px;
      }

      @include desktop {
        @include fontMedH1Little;
        line-height: 44px;
      }
    }
  }
}

.#{$block}--theme--366 {
  @include desktop {
    padding: 40px;
    border-radius: 16px;
    background: color(white-light);
  }

  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 20px;
      line-height: 28px;
      margin-bottom: 24px;
      padding: 0 16px;

      @include small-desktop {
        font-size: 28px;
        font-weight: 700;
        line-height: 36px;
        margin-bottom: 16px;
      }

      @include desktop {
        margin-bottom: 20px;
      }
    }
  }
}
</style>
