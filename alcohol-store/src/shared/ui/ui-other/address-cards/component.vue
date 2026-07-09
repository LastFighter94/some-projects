<template>
  <div :class="b()">
    <div
      v-for="(n, index) in count"
      :key="index"
      :class="b('block', { active: n === +value })"
    >
      <div>
        <FormRadio v-model:value="value" :model-value="n" />
        <!--      <FormRadio v-model:value="value" :label="`Radio ${n}`" :model-value="n" />-->
      </div>
      <div :class="b('info')" />
    </div>

    <ButtonAdd :class="b('add-block')" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { FormRadio } from '~/shared/ui/ui-form/radio/index.ts';
import { ButtonAdd } from '~/shared/ui/ui-button/button-add';

const count = ref(3);
const value = ref<string>('');

const { b } = useStyle('address-cards');
</script>

<style lang="scss">
$block: 'address-cards';

.#{$block} {
  @include tablet {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  &__block {
    display: flex;
    height: 126px;
    padding: 14px 16px;
    align-items: flex-start;
    gap: 12px;
    flex-shrink: 0;
    border-radius: 16px;
    border: 1px solid color('low-grey');
    margin-bottom: 15px;

    @include tablet {
      margin-bottom: 0;
    }
  }

  &__add-block {
    border-radius: 16px;
    height: 126px;
  }

  &--active {
    border-color: color('amethyst-purple');
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: space-around;
  }

  &__deliveryType,
  &__deliveryTime {
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    line-height: 140%; /* 19.6px */
  }

  &__deliveryType {
    font-weight: 700;
  }

  &__deliveryType {
    font-weight: 500;
  }

  &__address {
    color: color('dark-grey');
    /* Desktop/Medium_14 */
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }
}
</style>
