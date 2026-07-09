<template>
  <div :class="b('main-price-info-wrapper')">
    <div :class="b('gadget-img')">
      <div v-if="imgUrl" :class="b('gadget-img-wrapper')">
        <img :src="imgUrl" alt="gadget" :class="b('price-block-img')" />
      </div>
    </div>

    <div :class="b('main-price-info-text-wrapper')">
      <div>
        <p :class="b('main-price-info-text', { littleText: true })">
          {{ isRent ? 'Аренда' : 'Выкуп' }}
        </p>
        <span :class="b('main-price-info-text', { bigText: true })">{{
          gadgetName || '-'
        }}</span>
      </div>

      <div>
        <span :class="b('main-price-info-text', { priceText: true })">
          {{ getPriceString(price, 'Р') }}
        </span>
        <span :class="b('main-price-info-text', { littleText: true })">
          / {{ pricePeriod }}
        </span>
      </div>

      <div
        v-if="downPayment"
        :class="b('main-price-info-text', { littleText: true })"
      >
        Первоначальный взнос: {{ getPriceString(downPayment, 'Р') }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { getPriceString } from '~/shared/lib/glob-functions.ts';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';

const extrasStore = useExtrasStore();

const gadgetName = computed(() => extrasStore.getGadgetName);
const price = computed(() => extrasStore.getPrice);
const pricePeriod = computed(() => extrasStore.getPricePeriod);
const imgUrl = computed(() => extrasStore.getImgUrl);

const { b } = useStyle('price-calculate-desktop');

defineProps<{
  downPayment?: number;
  isRent: boolean;
}>();
</script>

<style lang="scss" scoped>
$block: 'price-calculate-desktop';

.#{$block} {
  &__main-price-info-wrapper {
    display: flex;
    background-color: color('bg-base');
    border-radius: 16px;
    padding: 12px;
    gap: 8px;
  }

  &__main-price-info-text-wrapper {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__main-price-info-text {
    &--littleText {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 16.8px */
      letter-spacing: 0.1px;
      color: color('base-secondary');
    }

    &--bigText {
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 120%; /* 19.2px */
      letter-spacing: -0.2px;
      color: color('base-color');
      font-family: 'HeadingNow', sans-serif;
      word-break: break-word;
    }

    &--priceText {
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 19.2px */
      letter-spacing: -0.24px;
      color: color('base-color');
    }
  }

  &__gadget-img {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__gadget-img-wrapper {
    background-color: color('white');
    border-radius: 12px;
    padding: 4px;
  }

  &__price-block-img {
    height: 64px;
    width: 64px;
  }
}
</style>
