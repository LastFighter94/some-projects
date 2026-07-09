<template>
  <div :class="b()">
    <span :class="b('title')">Период и тип оплаты</span>

    <span>Выберите тип и период оплаты подходящий вам</span>

    <div :class="b('little-gap')">
      <UiTabsSwitcher v-model="dealType" :tabs="tabs" is-grey-bg />

      <RadioBlockFeature
        v-for="item in currentPrices"
        :key="item.id"
        v-model="localPrice"
        :value="item.price"
      >
        <div :class="b('radio-row')">
          <p :class="b('radio-row--period-part')">
            {{ textByPriceInfo(item) }}
          </p>

          <template v-if="item.monthTarif && item.period === 6">
            <div :class="b('radio-row', { 'flex-part': true })">
              <span :class="b('radio-row--price-text')">
                {{ getPriceString(item.price, '₽') }}
              </span>

              <span> Платеж раз в месяц </span>
            </div>

            <div :class="b('radio-row', { 'flex-part': true })">
              <div :class="b('radio-row', { 'line-part-left': true })" />
              <div :class="b('radio-row', { 'line-part-right': true })" />
            </div>

            <div :class="b('radio-row', { 'flex-part': true })">
              <span> Сегодня </span>

              <span> Далее 5 месяцев </span>
            </div>
          </template>

          <template v-else>
            <p :class="b('radio-row--price-text')">
              {{ getPriceString(item.price, '₽') }}
            </p>
          </template>
        </div>
      </RadioBlockFeature>
    </div>

    <span>
      Оплата производится в начале периода и продлевается автоматически
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiTabsSwitcher } from '~/shared/ui/tabs-switcher';
import { RadioBlockFeature } from '~/features/radio-block';
import { useStyle } from '~/shared/lib/style.js';
import type { Tab } from '~/entities/commonTypes.ts';
import type { Price } from '~/entities/dictionary/model';
import {
  getPriceString,
  textByPriceInfo,
} from '~/shared/lib/glob-functions.ts';

const { b } = useStyle('catalog-device-period-and-type');

const props = defineProps<{
  modelValue: 'rent' | 'buy';
  pricesArr: Price[];
  currentPrice?: number;
}>();

const pricesArrNotBuyout = props.pricesArr.filter(
  (i) => i.requiredPeriod !== 1,
);
const pricesArrBuyout = props.pricesArr.filter((i) => i.requiredPeriod === 1);

const hasBuyoutArrPrices = pricesArrBuyout.length;
const hasNotBuyoutArrPrices = pricesArrNotBuyout.length;

onMounted(() => {
  if (hasBuyoutArrPrices && !hasNotBuyoutArrPrices) dealType.value = 'buy';
});

const currentPrices = computed(() => {
  return dealType.value === 'rent' ? pricesArrNotBuyout : pricesArrBuyout;
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: 'rent' | 'buy'): void;
  (e: 'update:currentPrice', value: number): void;
}>();

const localPrice = computed({
  get: () => props.currentPrice ?? 0,
  set: (value: number) => emit('update:currentPrice', value),
});

const dealType = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const tabs = computed((): Tab[] => {
  const res: Tab[] = [];

  if (hasNotBuyoutArrPrices) {
    res.push({ labelInfo: { mainLabel: 'Аренда' }, value: 'rent' });
  }

  if (hasBuyoutArrPrices) {
    res.push({ labelInfo: { mainLabel: 'Выкуп' }, value: 'buy' });
  }

  return res;
});
</script>

<style scoped lang="scss">
$block: 'catalog-device-period-and-type';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
  letter-spacing: 0.12px;
  color: color(base-secondary);
  word-break: break-word;

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    color: color('base-color');
  }

  &__radio-row {
    width: 100%;

    &--period-part {
      margin-bottom: 4px;
    }

    &--price-text {
      font-size: 20px;
      font-weight: 700;
      line-height: 120%;
      letter-spacing: -0.24px;
      color: color('base-color');
    }

    &--flex-part {
      display: flex;
      justify-content: space-between;
      width: 100%;
      align-items: flex-end;
      gap: 4px;
    }

    &--line-part-left,
    &--line-part-right {
      height: 8px;
      border-radius: 2px;
    }

    &--line-part-left {
      width: 80px;
      background-color: color('bg-primary-active');
    }

    &--line-part-right {
      width: 100%;
      background-color: color('bg-neutral-muted');
    }
  }

  &__little-gap {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
