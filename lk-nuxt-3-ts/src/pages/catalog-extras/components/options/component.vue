<template>
  <div :class="b()">
    <div :class="b('extras-checkbox-items')">
      <div v-if="hasInsurance" :class="b('insurance-wrapper')">
        <div :class="b('defence-wrapper')">
          <img :src="Defence" alt="Страховка" :class="b('defence-img')" />

          <div :class="b('insurance-info')">
            <span>Страховка</span>

            <span :class="b('secondary-text')">
              Мы покроем 100% стоимости поломки или повреждений
            </span>

            <div :class="b('price-text')">
              {{ getPriceString(insurancePrice, 'Р') }}
              <span :class="b('secondary-text')">/ {{ extraPeriod }}</span>
            </div>
          </div>
        </div>

        <UiBaseSwitcher
          :label="''"
          :toggle="insuranceParamToSend"
          @toggle="changeInsuranceParam"
        />
      </div>

      <div
        v-for="item in extras"
        :key="item.id"
        :class="b('extra')"
        role="button"
        tabindex="0"
        @click="toggleExtra(item.id)"
        @keydown.enter.space="toggleExtra(item.id)"
      >
        <div
          v-if="item.images?.[0] !== undefined"
          :class="b('extra-img-wrapper')"
          :style="{
            backgroundImage: item.images?.[0]
              ? `url(${item.images?.[0].url})`
              : undefined,
          }"
        >
          <UiCheckbox
            :label="''"
            :value="props.selectedExtras.includes(item.id)"
            @update:value="() => toggleExtra(item.id)"
            @click.stop
          />
        </div>
        <div :class="b('extra-info')">
          <p>
            {{ item.name }}
          </p>

          <p>
            <span :class="b('price-text')">{{
              getPriceString(item.price, 'Р')
            }}</span>
            <span :class="b('secondary-text')">/ {{ extraPeriod }}</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.js';
import { type PriceExtra } from '~/entities/commonTypes.ts';
import { UiBaseSwitcher } from '~/shared/ui/base-switcher';
import { UiCheckbox } from '~/shared/ui/checkbox';
import Defence from '~/assets/images/defence.png';
import { getPriceString } from '~/shared/lib/glob-functions.ts';

// PS: услуги хранения выпилены (в старом ЛК есть - в новом не надо)

const props = defineProps<{
  hasInsurance: boolean;
  extras: PriceExtra[];
  selectedExtras: number[];
  insuranceParamToSend: boolean;
  extraPeriod: string;
  insurancePrice?: number;
}>();

const emit = defineEmits<{
  (e: 'update:selectedExtras', value: number[]): void;
  (e: 'update:insuranceParamToSend', value: boolean): void;
}>();

const changeInsuranceParam = (val: boolean) => {
  emit('update:insuranceParamToSend', val);
};

function toggleExtra(id: number) {
  const isSelected = props.selectedExtras.includes(id);

  const newValue = isSelected
    ? props.selectedExtras.filter((v) => v !== id)
    : [...props.selectedExtras, id];

  emit('update:selectedExtras', newValue);
}

const { b } = useStyle('catalog-device-extras-options');
</script>

<style scoped lang="scss">
$block: 'catalog-device-extras-options';

.#{$block} {
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
  letter-spacing: 0.12px;
  color: color('base-color');

  &__secondary-text {
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
    color: color('base-secondary');
  }

  &__price-text {
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.24px;
  }

  &__insurance-wrapper {
    padding: 12px;
    display: flex;
    justify-content: space-between;
    background: linear-gradient(
      93deg,
      color('bg-interactive-subtle') -8.19%,
      color('bg-interactive-default') 151.76%
    );
    border-radius: 16px;
    align-items: flex-start;
  }

  &__defence-wrapper {
    display: flex;
    gap: 8px;
  }

  &__defence-img {
    width: 64px;
    height: 64px;
  }

  &__insurance-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__extras-checkbox-items {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__extra {
    display: flex;
    background-color: color('bg-base');
    border: 2px solid color('border-base-negative');
    border-radius: 16px;
    gap: 8px;
    align-items: center;
  }

  &__extra-img-wrapper {
    width: 78px;
    height: 78px;
    padding: 8px;
    flex-shrink: 0;
    background-size: cover;
    background-color: color('white');
    border-radius: 16px;
  }

  &__extra-info {
    padding-right: 8px;
  }
}
</style>
