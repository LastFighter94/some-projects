<template>
  <div :class="b()">
    <UiButton
      :class="b('button')"
      name="Добавить в корзину и перейти"
      :size="BtnSizes.VerySlim"
      @click="onSubmit"
    />

    <div :class="b('center')">
      <div :class="b('center-top')">
        <p :class="b('row-text')">Количество товаров</p>
        <p :class="b('row-text-bold')">19 шт</p>
      </div>
      <div :class="b('center-bottom')">
        <p :class="b('row-text')">Объем</p>
        <p :class="b('row-text-bold')">30 л</p>
      </div>
    </div>

    <div :class="b('bottom')">
      <p :class="b('total')">Итого</p>
      <p :class="b('total-price')">от 17 610 ₽</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['submit']);

function onSubmit() {
  emits('submit');
}

const { b } = useStyle('calculator-summary');
</script>

<style scoped lang="scss">
$block: 'calculator-summary';

.#{$block} {
  width: 100%;
  padding: 20px;
  background-color: color(white);
  border-radius: 16px;
  max-width: 343px;

  @include small-desktop {
    margin-top: 28px;
    max-width: 513px;
    height: max-content;
  }

  &__button {
    width: 100%;
    height: 46px;
  }

  &__center {
    margin-top: 20px;
    padding-bottom: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-bottom: 1px solid color(grey-line);

    @include small-desktop {
      margin-top: 28px;
    }

    &-top,
    &-bottom {
      display: flex;
      justify-content: space-between;
    }
  }

  &__row-text,
  &__row-text-bold {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      letter-spacing: 0.16px;
    }
  }

  &__row-text-bold {
    font-weight: 600;
  }

  &__bottom {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__total,
  &__total-price {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }
}
</style>
