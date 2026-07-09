<template>
  <div :class="b()">
    <GadgetInfoLittleBlock
      :is-rent="extrasStore.getIsRent"
      :down-payment="extrasStore.getDownPayment"
    />

    <div>
      <div :class="b('prices-arr-wrapper')">
        <div v-for="price in pricesArr" :key="price.name" :class="b('price')">
          <span :class="b('price--name')">{{ price.name }}</span>
          <span :class="b('price--value')">{{
            getPriceString(price.price, 'Р')
          }}</span>
        </div>
      </div>

      <div :class="b('price-hr')" />

      <div :class="b('price')">
        <span :class="b('price--name')">Итого</span>

        <UiSpinLoader v-if="props.isLoadingPrice" :size="30" />

        <span v-else :class="b('price--big-value')">
          {{ getPriceString(totalPrice, 'Р') }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { getPriceString } from '~/shared/lib/glob-functions.ts';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { GadgetInfoLittleBlock } from '~/features/gadget-info-little-block';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';
import type { priceArrItem } from '~/entities/stores/extrasStore/store-model.ts';

const props = defineProps<{
  isLoadingPrice: boolean;
}>();

const extrasStore = useExtrasStore();
const pricesArr = computed((): priceArrItem[] => extrasStore.getPricesArr);
const totalPrice = computed(() => extrasStore.getTotalPrice);

const { b } = useStyle('price-calculate-desktop');
</script>

<style lang="scss" scoped>
$block: 'price-calculate-desktop';

.#{$block} {
  width: 352px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__prices-arr-wrapper {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__price {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &--name,
    &--value {
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 19.6px */
      letter-spacing: 0.12px;
    }

    &--name {
      color: color('base-secondary');
    }

    &--value {
      color: color('base-color');
      font-weight: 600;
    }

    &--big-value {
      color: color('base-color');
      font-size: 20px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 24px */
      letter-spacing: -0.24px;
    }
  }

  &__price-hr {
    height: 1px;
    background-color: color('bg-neutral-muted');
    width: 100%;
    margin: 12px 0;
  }
}
</style>
