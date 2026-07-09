<template>
  <div :class="b(true)">
    <div :class="b('head')">
      <div :class="b('title')">
        <div :class="b('title-top-level')">
          <PharmacyLogo :logo="pharmacy?.brand?.logoUrl" />
          <p :class="b('title-name')">
            {{ pharmacy.name }}
          </p>
        </div>
        <div :class="b('address')">
          {{ pharmacy.address }}
        </div>
        <div v-if="pharmacy.subway && pharmacy.subway.name" :class="b('metro')">
          <span
            :class="b('metro-dot')"
            :style="`background-color: #${pharmacy.subway.color}`"
          />
          <p>{{ pharmacy.subway.name }}</p>
        </div>
        <div :class="b('work-time')">
          {{
            pharmacy.is24Hour
              ? $t('pharmacy.aroundTheClock')
              : pharmacy.workTime
          }}
        </div>

        <p
          v-if="pharmacy?.hasOtherDeliveryDates"
          :class="b('notification-text')"
        >
          Обратите внимание на дату доставки заказа в аптеку!
        </p>
      </div>
      <UiIcon
        :name="IconName.CLOSE"
        :class="b('icon-close')"
        @click="closeSideBar"
      />
    </div>

    <div :class="b('content')">
      <div :class="b('notification')">
        <p
          :class="
            b('products-available', {
              'not-all-available': checkAllProductsAvailable,
            })
          "
        >
          {{ getProductsAvailableText }}
        </p>
      </div>

      <div :class="b('products')">
        <CheckoutMapProduct
          v-for="product in sortedProducts"
          :key="product.productId"
          :product-id="product.productId"
          :item-type="product.itemType"
          :pharmacy="pharmacy"
          @add="onAddCount"
          @remove="onRemoveCount"
        />
      </div>
    </div>

    <div :class="b('accept')">
      <FormButton :block="true" @click="selectPharmacy">
        {{ $t('checkout.takeFromHere') }}
      </FormButton>
    </div>

    <div v-if="isLoading" :class="b('loader')">
      <UiSpinLoader :size="80" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { CheckoutMapProduct } from '@/pages/checkout/components/checkout-delivery/checkout-map/product';
import { FormButton } from '@/shared/ui/form/button';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import {
  CheckoutPharmacyWithProducts,
  OrderItemType,
} from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { MapBrandImage } from '@/features/map/brand-image';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const props = defineProps({
  pharmacy: {
    type: Object as PropType<CheckoutPharmacyWithProducts>,
    required: true,
  },
});

const checkoutStore = useCheckoutStore();
const isLoading = ref(false);

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { t } = useI18n();

const sortedProducts = computed(() => {
  const productsCopy = [...props.pharmacy.products];

  productsCopy.sort((a, b) => {
    const aPriority =
      a.groups && a.groups.length > 0
        ? Math.min(
            ...a.groups.map(
              (group) =>
                (group.isNotAvailable ? 2 : 0) + (group.isMoreOneDay ? 1 : 0),
            ),
          )
        : 0;
    const bPriority =
      b.groups && b.groups.length > 0
        ? Math.min(
            ...b.groups.map(
              (group) =>
                (group.isNotAvailable ? 2 : 0) + (group.isMoreOneDay ? 1 : 0),
            ),
          )
        : 0;

    return aPriority - bPriority;
  });

  return productsCopy;
});

const getProductsAvailableText = computed(() => {
  return `${t('checkout.available')} ${props.pharmacy?.availableCount} ${t('checkout.from')} ${totalProductsCount.value} ${declensionOfNum(totalProductsCount.value, ['товара', 'товаров', 'товаров'])}`;
});

const totalProductsCount = computed(() => {
  return checkoutStore.productsCount;
});

const checkAllProductsAvailable = computed(() => {
  return props.pharmacy?.availableCount !== totalProductsCount.value;
});

function closeSideBar() {
  emit('close');
}

async function selectPharmacy() {
  isLoading.value = true;
  await checkoutStore.selectPharmacy(props.pharmacy.id);
  emit('close-map');
  isLoading.value = false;
}

async function onAddCount({
  productId,
  itemType,
}: {
  productId: string;
  itemType: OrderItemType;
}) {
  isLoading.value = true;
  await checkoutStore.changeCount(productId, 1, undefined, itemType);
  isLoading.value = false;
}

async function onRemoveCount({
  productId,
  itemType,
}: {
  productId: string;
  itemType: OrderItemType;
}) {
  isLoading.value = true;
  await checkoutStore.changeCount(productId, -1, undefined, itemType);
  isLoading.value = false;
}

const emit = defineEmits(['close', 'close-map']);
const { b } = useStyle('map-sidebar');
</script>

<style lang="scss" scoped>
$block: 'map-sidebar';

.#{$block} {
  background: #f0f3f6;
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border: 1px solid color(grey-whisper);
  z-index: 10000000;

  @include small-desktop {
    position: absolute;
    left: unset;
    max-width: 437px;
    width: 100%;
  }

  &__head {
    display: flex;
    justify-content: space-between;
    padding: 20px 16px 14px 16px;
    background: color(white-light);
  }

  &__title-top-level {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  &__title-name {
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
  }

  &__icon-close {
    @include hover;
  }

  &__content {
    padding: 14px 16px;
    background: color(white-light);
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow-y: scroll;
  }

  &__notification {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__products-available {
    @include fontBoldRegular;
    color: color(green-txt);

    &--not-all-available {
      color: color(orange-txt);
    }
  }

  &__notification-text {
    @include fontCapture();
    background-color: #94e3f7;
    padding: 8px 12px;
    border-radius: 4px;
    border: 1px solid #000;
    margin-top: 14px;
  }

  &__accept {
    width: 100%;
    position: absolute;
    background: transparent;
    bottom: 12px;
    padding: 0 32px;

    @include small-desktop {
      bottom: 33px;
    }
  }

  &__products {
    margin-bottom: 50px;

    @include small-desktop {
      margin-bottom: 80px;
    }
  }

  &__loader {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(255, 255, 255, 0.5);
  }

  &__address {
    display: block;
    margin-top: 14px;
  }

  &__work-time {
    &::before {
      content: '';
      display: block;
      width: 8px;
      height: 8px;
      border: 2px solid #00997b;
      flex-shrink: 0;
      margin-right: 8px;
      margin-top: 1px;
      border-radius: 50%;
    }

    display: flex;
    align-items: center;
    margin-top: 10px;
    color: #666;
  }

  &__metro {
    display: flex;
    align-items: center;
    margin-top: 10px;
    gap: 4px;
    @include fontCapture();
  }

  &__metro-dot {
    width: 10px !important;
    height: 10px;
    border-radius: 50%;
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
