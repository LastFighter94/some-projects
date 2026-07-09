<template>
  <div :class="b(true)">
    <p :class="b('title')">{{ $t('checkout.methodOfDelivery') }}</p>
    <UiTextNotice v-if="errorMessage" :text="errorMessage" error />
    <UiTextNotice
      v-if="isRecipe"
      :text="$t('checkout.productsNotDeliver')"
      warning
    >
      <span :class="b('scroll-link')" @click="scrollTop">
        {{ $t('checkout.viewProducts') }}
      </span>
    </UiTextNotice>
    <CheckoutSwitcher
      v-model="selectedDeliveryType"
      :options="[
        {
          text: $t('checkout.pickup'),
          value: 'pickup',
          icon: IconName.LOCATION_GREY,
          disabled: false,
        },
        {
          text: $t('checkout.delivery'),
          value: 'delivery',
          icon: IconName.COURIER,
          disabled: hasOnlyRecipeProducts,
        },
      ]"
      @update:model-value="onUpdateDeliveryType"
      @pre-select-warning="emit('pre-select-warning', $event)"
    />
    <DeliveryTypePickup
      v-if="checkoutStore.deliveryType === 'pickup'"
      :is-pre-selection-forced-decline="isPreSelectionForcedDecline"
      @set-pre-selection-forced-decline="
        emit('set-pre-selection-forced-decline')
      "
    />
    <DeliveryTypeDeliver
      v-else
      :is-pre-selection-forced-decline="isPreSelectionForcedDecline"
      @set-pre-selection-forced-decline="
        emit('set-pre-selection-forced-decline')
      "
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { IconName } from '@/shared/ui/icon';
import { DeliveryTypeDeliver } from '@/pages/checkout/components/checkout-delivery/delivery-type-deliver';
import { CheckoutSwitcher } from '@/pages/checkout/components/checkout-delivery/switcher';
import { DeliveryTypePickup } from '@/pages/checkout/components/checkout-delivery/delivery-type-pickup';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { UiTextNotice } from '@/shared/ui/text-notice';
import { DeliveryType } from '@/entities/checkout';

defineProps({
  isPreSelectionForcedDecline: {
    type: Boolean,
    default: false,
  },
});

const { t } = useI18n();
const checkoutStore = useCheckoutStore();

const selectedDeliveryType = computed(() => {
  return checkoutStore.deliveryType;
});

const isRecipe = computed(() => {
  return checkoutStore.checkIsRecipe();
});

const hasOnlyRecipeProducts = computed(() => {
  return checkoutStore.hasOnlyRecipeProducts();
});

function scrollTop() {
  emit('scroll-to-products');
}

const errorMessage = computed(() => {
  let text = '';

  if (
    checkoutStore.hasErrorBeforeMakeOrder &&
    checkoutStore.deliveryType === 'pickup' &&
    !checkoutStore.state.pickupPoint
  ) {
    text = t('checkout.errorNoPharmacySelected');
  }

  return text;
});

function onUpdateDeliveryType(type: DeliveryType) {
  if (type === 'pickup') {
    checkoutStore.clearTimeSlots();
  }

  if (type === 'delivery') {
    checkoutStore.clearTimeSlots();
    checkoutStore.setNewAddress('', '', '', '', '', 0, 0);
  }
}

const emit = defineEmits([
  'scroll-to-products',
  'pre-select-warning',
  'set-pre-selection-forced-decline',
]);

const { b } = useStyle('checkout-delivery');
</script>

<style scoped lang="scss">
$block: 'checkout-delivery';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include tablet {
    padding: 0;
  }

  &__scroll-link {
    color: color(primary);
    margin-left: 4px;
    cursor: pointer;

    @include hover {
      color: color(secondary);
    }
  }

  &__title {
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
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
