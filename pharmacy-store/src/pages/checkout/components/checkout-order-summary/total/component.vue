<template>
  <div :class="b(true)">
    <div v-if="bonuses?.precalculatedBonuses" :class="b('details')">
      <p :class="b('details-description')">
        {{ $t('checkout.willBeCredited') }}
      </p>
      <p :class="b('amount')">
        {{ formatDecimal(bonuses?.precalculatedBonuses) }}
        {{
          declensionOfNum(bonuses?.precalculatedBonuses, [
            'бонус',
            'бонуса',
            'бонусов',
          ])
        }}
      </p>
    </div>
    <div :class="b('details')">
      <p :class="b('details-description')">
        {{ $t('checkout.products') }} {{ totals?.totalAmount }}
        {{ $t('checkout.countName') }}
      </p>
      <p :class="b('total-price')">
        {{ formatCurrency(totals.totalPriceNoDiscount) }}
      </p>
    </div>
    <div v-if="isSelectedDeliveryType" :class="b('details')">
      <p :class="b('details-description')">Доставка</p>
      <p :class="b('total-price')">
        {{ formatCurrency(totals?.totalDeliveryCost || 0) }}
      </p>
    </div>
    <div v-if="totalDiscount" :class="b('details')">
      <p :class="b('details-description')">
        {{ $t('checkout.discountAndPromotions') }}
      </p>
      <p :class="b('stocks')">{{ formatCurrency(totals?.totalDiscount) }}</p>
    </div>
    <div :class="b('result')">
      <p :class="b('result-description')">{{ $t('checkout.total') }}:</p>
      <p :class="b('result-price')">{{ formatCurrency(totals?.totalPrice) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { formatCurrency, formatDecimal } from '@/shared/lib/formatter';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';

const checkoutStore = useCheckoutStore();

const totals = computed(() => {
  return checkoutStore.state.totals;
});

const totalDiscount = computed(() => {
  return checkoutStore.state.totals.totalDiscount;
});

const isSelectedDeliveryType = computed(() => {
  return (
    (checkoutStore.deliveryType === 'delivery' &&
      checkoutStore.selectedDeliveryDate &&
      checkoutStore.selectedDeliveryTime !== null) ||
    totals.value?.totalDeliveryCost
  );
});

const bonuses = computed(() => {
  return checkoutStore.state.bonuses;
});

const { b } = useStyle('checkout-total');
</script>

<style scoped lang="scss">
$block: 'checkout-total';

.#{$block} {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 4px;
  order: 2;

  @include tablet {
    padding: 20px 0;
  }

  @include small-desktop {
    order: 1;
    padding: 20px;
    border: 1px solid color(grey-whisper);
  }

  &__details {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  &__details-description {
    @include fontRegular;
    width: 140px;
  }

  &__result {
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
  }

  &__result-price {
    text-align: right;
  }

  &__result-description {
    width: 140px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__amount {
      @include fontMedRegular;
      text-align: right;
    }

    &__total-price {
      @include fontMedRegular;
      text-align: right;
    }

    &__stocks {
      @include fontMedRegular;
      color: color(primary);
      text-align: right;
    }
  }
}

.#{$block}--theme--366 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 4px;

  @include small-desktop {
    border: 1px solid color(grey-whisper);
  }
  .#{$block} {
    &__details {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }

    &__amount {
      @include fontBoldRegular;
      text-align: right;
    }

    &__total-price {
      @include fontBoldRegular;
      text-align: right;
    }

    &__stocks {
      @include fontBoldRegular;
      color: color(primary);
      text-align: right;
    }
  }
}
</style>
