<template>
  <div :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        <PharmacyLogo width="30" height="30" :logo="pharmacy?.brand?.logoUrl" />
        {{ pharmacy.name }}
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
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
    <div :class="b('controller')">
      <div :class="b('metro')">
        <template v-if="pharmacy.subway && pharmacy.subway.name">
          <span
            :class="b('metro-dot')"
            :style="`background-color: #${pharmacy.subway.color}`"
          />
          <p>{{ pharmacy.subway.name }}</p>
        </template>
      </div>
      <div :class="b('work-time')">
        <p>
          {{ pharmacy.workTime }}
        </p>
      </div>
      <div>
        <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="24" height="24" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue/dist/vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { CheckoutPharmacyWithProducts } from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const props = defineProps({
  pharmacy: {
    type: Object as PropType<CheckoutPharmacyWithProducts>,
    default: () => {},
  },
});

const checkoutStore = useCheckoutStore();

const { t } = useI18n();

const totalProductsCount = computed(() => {
  return checkoutStore.productsCount;
});

const checkAllProductsAvailable = computed(() => {
  return props.pharmacy.availableCount !== totalProductsCount.value;
});

const getProductsAvailableText = computed(() => {
  return `${t('checkout.available')} ${props.pharmacy.availableCount} ${t('checkout.from')} ${totalProductsCount.value} ${declensionOfNum(totalProductsCount.value, ['товара', 'товаров', 'товаров'])}`;
});

const { b } = useStyle('checkout-pharmacy-list-item');
</script>

<style scoped lang="scss">
$block: 'checkout-pharmacy-list-item';

.#{$block} {
  max-width: calc(100% - 417px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 30px 16px 20px;
  border-bottom: 1px solid color(grey-whisper);

  @include hover {
    background: #f0f3f6 !important;
    background: color(blue-gray-fon);
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 4px;
    @include fontCapture();
  }

  &__metro-dot {
    width: 10px !important;
    height: 10px;
    border-radius: 50%;
  }

  &__controller {
    display: grid;
    grid-template-columns: 100px 80px 20px;
    justify-content: flex-end;
    align-items: center;
    gap: 20px;

    @include desktop {
      grid-template-columns: 160px 140px 24px;
    }
  }

  &__work-time {
    @include fontCapture();
    color: color(grey-dim);
  }

  &__address {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__address-title {
    @include fontBoldRegular;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__address-city {
    @include fontCapture();
  }

  &__products-available {
    color: color(green-txt);
    @include fontBoldCapture;

    &--not-all-available {
      color: color(orange-txt);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__controller {
      grid-template-columns: 110px 80px 10px;

      @include desktop {
        grid-template-columns: 160px 140px 24px;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
