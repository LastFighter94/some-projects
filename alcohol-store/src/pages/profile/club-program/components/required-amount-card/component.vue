<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('text-mobile')">Осталось потратить еще</p>
      <p :class="b('text-desktop')">Нужно купить на</p>

      <p :class="b('price')">54 535 ₽</p>
    </div>

    <div :class="b('sale-block')">
      <p :class="b('text')">До скидки в <span :class="b('bold')">5%</span></p>
      <UiTooltip
        :class="b('icon')"
        text="В данный момент ваша скидка составляет 3%. Чтобы получить скидку 5%, нужно сделать покупку на сумму 54 535 ₽ или более."
        text-mobile="В данный момент ваша скидка составляет 3%. Чтобы получить скидку 5%, нужно сделать покупку на сумму 54 535 ₽ или более."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiTooltip } from '~/shared/ui/tooltip';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('required-amount-card');
</script>

<style scoped lang="scss">
$block: 'required-amount-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  padding: 20px;
  border-radius: 16px;
  background-color: color(light-grey);
  height: 129px;

  @include small-desktop {
    max-width: 210px;
    height: 193px;
    padding: 24px;
  }

  &__text-mobile,
  &__text-desktop {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
  }

  &__text-mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__text-desktop {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__price {
    margin-top: 8px;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      margin-top: 4px;
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__sale-block {
    display: flex;
    align-items: center;
    gap: 4px;

    @include small-desktop {
      gap: 6px;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__icon {
    cursor: pointer;
    color: color(dark-grey);
  }
}
</style>
