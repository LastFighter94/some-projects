<template>
  <div :class="b()" @click="goToDeviceTariff">
    <div :class="b('device-top')">
      <div :class="b('tags')">
        <UiTag
          v-if="gadget.id % 2 === 0"
          :color="TagTypes.blue"
          :text="'Возможен выкуп'"
        />
        <UiTag
          v-if="gadget.id % 2 === 0"
          :color="TagTypes.grey"
          :text="'2 батареи 12 Ah'"
        />
        <UiTag
          v-if="gadget.id % 2 !== 0"
          :color="TagTypes.green"
          :text="'Аренда'"
        />
        <UiTag
          v-if="gadget.id % 2 !== 0"
          :color="TagTypes.red"
          :text="'Новая модель'"
        />
      </div>
      <div :class="b('device-top--img-wrapper')">
        <img
          :class="b('device-top--img')"
          :src="gadget.images[0].url"
          :alt="gadget.name"
        />
      </div>
      <div>
        <UiTag
          :icon="'svgIot'"
          :color="TagTypes.white"
          :text="'IoT установлен'"
        />
      </div>
    </div>

    <div :class="b('device-content')">
      <h1 :class="b('device-name')">{{ gadget.name }}</h1>

      <span :class="b('description')">
        Стандартный тариф для стабильной и комфортной работы каждый день
      </span>

      <div :class="b('device-prices')">
        <div :class="b('device-prices--rent')">
          <p>Аренда от</p>
          <p>
            <span :class="b('device-prices--buyout--bold')">
              {{ getPriceString(littlePrice.price, '₽') }}
            </span>
            <span :class="b('device-prices--buyout--secondary')">
              / {{ periodStr(littlePrice) }}</span
            >
          </p>
        </div>

        <div
          v-if="littleRequiredPeriodPrice"
          :class="b('device-prices--buyout')"
        >
          <p>Выкуп от</p>
          <p>
            <span :class="b('device-prices--buyout--bold')">{{
              getPriceString(littleRequiredPeriodPrice.price, '₽')
            }}</span>
            <span :class="b('device-prices--buyout--secondary')">
              / {{ periodStr(littlePrice) }}</span>
          </p>
        </div>
      </div>

      <UiButton
        :color="BtnColors.Primary"
        :name="'Арендовать'"
        :class="b('rent-btn')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { Gadget, Price } from '~/entities/dictionary/model';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { UiTag } from '~/shared/ui/tag';
import { TagTypes } from '~/shared/ui/tag/model.ts';
import { routerName } from '~/router/model.ts';
import { getPriceString } from '~/shared/lib/glob-functions.ts';

const { gadget } = defineProps<{
  gadget: Gadget;
}>();

const littlePrice = computed(() => {
  const minObj = gadget.prices.reduce((min, current) => {
    return current.price < min.price ? current : min;
  }, gadget.prices[0]);

  return minObj ?? {};
});

const littleRequiredPeriodPrice = computed(() => {
  const validPrices = gadget.prices.filter((p) => p.requiredPeriod === 1);

  if (!validPrices.length) return 0;

  const minObj = validPrices.reduce((min, current) => {
    return current.price < min.price ? current : min;
  }, validPrices[0]);

  return minObj ?? {};
});

const periodStr = (price: Price) => {
  if (!price.weekTarif && price.period !== 7) {
    return 'день';
  }

  if (!price.monthTarif && price.weekTarif) {
    return 'неделя';
  }

  if (price.period === 7 && !price.monthTarif) {
    return 'неделя';
  }

  if (price.weekTarif) return 'неделя';
  if (price.dayTarif) return 'день';
  if (price.monthTarif) return 'месяц';
  return 'месяц';
};

const { b } = useStyle('catalog-item');

const router = useRouter();

const goToDeviceTariff = async () => {
  await router.push({
    name: routerName.CATALOG_DEVICE,
    params: {
      device: gadget.name,
    },
  });
};
</script>

<style scoped lang="scss">
$block: 'catalog-item';

.#{$block} {
  display: flex;
  padding: 4px;
  flex-direction: column;
  flex: 1 0 0;
  border-radius: 24px;
  background: color('white');

  &__device-top {
    background-color: color('white');
    border: 2px color('bg-base') solid;
    border-radius: 20px;
    width: 100%;
    display: flex;
    align-items: start;
    padding: 14px;
    gap: 10px;
    flex-direction: column;

    &--img-wrapper {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    &--img {
      max-width: 300px;
      max-height: 220px;
      background: color('white');
    }
  }

  &__tags {
    display: flex;
    gap: 4px;
  }

  &__device-content {
    margin: 12px 0;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  &__rent-btn {
    margin-top: auto;
  }

  &__device-name {
    font-family: 'HeadingNow', sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 28.8px */
    letter-spacing: -0.2px;
    color: color('base-color');
    display: flex;
    word-break: break-word;
    margin-bottom: 8px;

    @include tablet {
      font-size: 24px;
    }
  }

  &__description {
    color: color('base-secondary');
    word-break: break-word;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    margin-bottom: 12px;
  }

  &__device-prices {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;

    &--buyout,
    &--rent {
      display: flex;
      flex-direction: column;
      border: 1px solid color('border-base-hover');
      border-radius: 16px;
      padding: 8px 12px;
      width: 100%;
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 19.6px */
      letter-spacing: 0.12px;
      word-break: break-word;

      &--bold {
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 120%; /* 19.2px */
        letter-spacing: -0.24px;
      }

      &--secondary {
        color: color('base-secondary');
      }
    }
  }
}
</style>
