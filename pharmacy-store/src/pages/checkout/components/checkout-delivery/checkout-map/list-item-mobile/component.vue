<template>
  <div :class="b(true)">
    <div v-if="isLoading" :class="b('loader')">
      <UiSpinLoader :size="80" />
    </div>

    <div :class="b('address')">
      <div :class="b('address-title')">
        <PharmacyLogo width="26" height="26" :logo="pharmacy?.brand?.logoUrl" />
        {{ pharmacy.name }}
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>

      <div v-if="pharmacy.subway && pharmacy.subway.name" :class="b('metro')">
        <span
          :class="b('metro-dot')"
          :style="`background-color: #${pharmacy.subway.color}`"
        />
        <p>
          {{ pharmacy.subway.name }}
        </p>
      </div>
    </div>
    <div :class="b('controller')">
      <div :class="b('work-time')">
        <p>
          {{ pharmacy.workTime }}
        </p>
      </div>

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

    <div :class="b('action')">
      <FormButton
        :style-type="ButtonStyle.BORDER"
        :block="true"
        :size="ButtonSize.EXTRA_SMALL"
        @click="openSidebar"
      >
        Подробнее
      </FormButton>
      <FormButton
        :block="true"
        :size="ButtonSize.EXTRA_SMALL"
        @click="selectPharmacy"
      >
        Заберу отсюда
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { CheckoutPharmacyWithProducts } from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const emit = defineEmits(['open:sidebar', 'close-map']);

const props = defineProps({
  pharmacy: {
    type: Object as PropType<CheckoutPharmacyWithProducts>,
    default: () => {},
  },
});

const { t } = useI18n();

const checkoutStore = useCheckoutStore();
const isLoading = ref(false);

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

function openSidebar() {
  emit('open:sidebar');
}

async function selectPharmacy() {
  isLoading.value = true;
  await checkoutStore.selectPharmacy(props.pharmacy.id);
  emit('close-map');
  isLoading.value = false;
}
</script>

<style scoped lang="scss">
$block: 'checkout-pharmacy-list-item';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 30px 16px 20px;
  border-bottom: 1px solid color(grey-whisper);
  position: relative;

  &__loader {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(255, 255, 255, 0.7);
    z-index: 20;
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 4px;
    @include fontCapture();
  }

  &__metro-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    text-align: left;
  }

  &__controller {
    width: 100%;
    display: flex;
    flex-direction: column;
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
    margin-top: 8px;
    color: color(green-txt);
    @include fontBoldCapture;

    &--not-all-available {
      color: color(orange-txt);
    }
  }

  &__action {
    margin-top: 16px;
    display: flex;
    gap: 12px;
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
