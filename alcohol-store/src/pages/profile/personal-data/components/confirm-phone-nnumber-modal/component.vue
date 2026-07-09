<template>
  <div :class="b()">
    <p :class="b('title')">Подтвердите текущий номер</p>
    <p :class="b('text')">
      Мы отправим СМС с кодом подтверждения на ваш текущий номер
      <span :class="b('bold')">+7 920 123-45-67</span>
    </p>
    <UiButton
      :class="b('button')"
      :size="BtnSizes.VerySlim"
      name="Получить код подтверждения"
      @click="onGetCodePhoneNumber"
    />
    <p :class="b('support-text')">Обратиться в службу поддержки</p>
  </div>
</template>

<script setup lang="ts">
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const emits = defineEmits(['get-code-phone-number']);

function onGetCodePhoneNumber() {
  emits('get-code-phone-number');
}

const { b } = useStyle('confirm-phone-number-modal');
</script>

<style scoped lang="scss">
$block: 'confirm-phone-number-modal';

.#{$block} {
  width: 100%;

  &__title {
    max-width: 313px;
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      max-width: unset;
      font-size: 24px;
    }
  }

  &__text {
    margin-top: 16px;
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

  &__bold {
    font-weight: 600;
    color: color(dark-violet);
  }

  &__button {
    margin-top: 20px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }

  &__support-text {
    width: 100%;
    text-align: center;
    margin-top: 12px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include small-desktop {
      margin-top: 16px;
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }
}
</style>
