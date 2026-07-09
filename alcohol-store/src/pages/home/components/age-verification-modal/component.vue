<template>
  <div :class="b()">
    <p :class="b('title')">Вам есть 18 лет?</p>
    <p :class="b('text')">
      Продолжая пользоваться сайтом, вы подтверждаете, что вам больше 18 лет, и
      соглашаетесь с политикой обработки персональных данных
    </p>

    <div :class="b('buttons')">
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        name="Да, мне есть 18"
        @click="onSubmit"
      />
      <UiButton
        :class="b('button')"
        :size="BtnSizes.VerySlim"
        :color="BtnColors.GhostLavender"
        name="Нет, я младше"
        @click="onCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['submit', 'cancel']);

function onSubmit() {
  emits('submit');
}

function onCancel() {
  emits('cancel');
}
const { b } = useStyle('age-verification-modal');
</script>

<style scoped lang="scss">
$block: 'age-verification-modal';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__buttons {
    margin-top: 16px;
    display: flex;
    justify-content: space-between;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__button {
    width: 164.5px;
    height: 46px;

    @include small-desktop {
      width: 220px;
      height: 50px;
    }
  }
}
</style>
