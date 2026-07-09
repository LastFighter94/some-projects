<template>
  <div :class="b(true)">
    <template v-if="!selectedPharmacy">
      <p :class="b('title')">Выберите аптеку для получения заказа</p>
      <div
        :class="b('choose')"
        :style="{ backgroundImage: `url(${MapImage})` }"
      >
        <div :class="b('action')">
          <FormButton
            :block="true"
            :size="ButtonSize.LARGE"
            :class="b('choose-button')"
            @click="changeMapStatus"
          >
            {{ $t('checkout.chooseStore') }}
          </FormButton>
        </div>
      </div>
    </template>

    <template v-else>
      <PharmacySelected
        :selected-pharmacy="selectedPharmacy"
        @change-pharmacy="changeMapStatus"
      />
    </template>
    <CheckoutMap
      v-if="mapStatus"
      :map-status="mapStatus"
      @close="changeMapStatus"
    />

    <CheckoutPreSelectModal
      v-if="isPreSelectModalVisible && checkoutStore.isPreSelection"
      :show="isPreSelectModalVisible"
      change-type="switchPharmacy"
      @close-modal="isPreSelectModalVisible = false"
      @confirm-change="confirmChangePreSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { PharmacySelected } from '@/pages/checkout/components/checkout-delivery/delivery-type-pickup/pharmacy-selected';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import MapImage from '@/public/checkout/map-image.jpg';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { CheckoutPreSelectModal } from '@/pages/checkout/components/checkout-pre-select-modal';

const props = defineProps({
  isPreSelectionForcedDecline: {
    type: Boolean,
    default: false,
  },
});

const checkoutStore = useCheckoutStore();

const mapStatus = ref(false);
const isPreSelectModalVisible = ref(false);

const CheckoutMap = defineAsyncComponent(
  () =>
    import(
      '@/pages/checkout/components/checkout-delivery/checkout-map/component.vue'
    ),
);

function changeMapStatus() {
  if (checkoutStore.isPreSelection) {
    if (!props.isPreSelectionForcedDecline) {
      isPreSelectModalVisible.value = true;
    } else {
      mapStatus.value = !mapStatus.value;
    }
  } else {
    mapStatus.value = !mapStatus.value;
  }
}

function confirmChangePreSelect() {
  checkoutStore.isPreSelection = false;
  emit('set-pre-selection-forced-decline');
  isPreSelectModalVisible.value = false;
  changeMapStatus();
}

const selectedPharmacy = computed(() => {
  return checkoutStore.state.pickupPoint;
});

const emit = defineEmits(['set-pre-selection-forced-decline']);

const { b } = useStyle('delivery-type-pickup');
</script>

<style scoped lang="scss">
$block: 'delivery-type-pickup';

.#{$block} {
  &__title {
    @include fontCapture;
    margin-bottom: 20px;

    @include tablet {
      display: none;
    }
  }

  &__choose {
    padding: 0 40px;
    background-size: cover;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    border: 1px solid color(grey-whisper);
  }

  &__action {
    max-width: 372px;
    width: 100%;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__choose {
      min-height: 120px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__choose {
      min-height: 112px;
    }
  }
}
</style>
