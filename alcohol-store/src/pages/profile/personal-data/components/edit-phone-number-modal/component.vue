<template>
  <div :class="b()">
    <p :class="b('title')">Введите новый номер телефона</p>
    <p :class="b('text')">
      Введите номер, к которому хотите привязать аккаунт. Мы отправим код
      подтверждения
    </p>

    <UiInput
      :class="b('phone-number-input')"
      :model-value="phoneNumber"
      input-type="text"
      placeholder="Введите номер"
      label="Номер телефона"
    />

    <UiButton
      :class="b('button')"
      name="Получить код подтверждения"
      :size="BtnSizes.VerySlim"
      @click="onGetCode"
    />

    <p :class="b('agreement-text')">
      Нажимая кнопку, я даю согласие на обработку персональных данных
    </p>

    <p :class="b('support-text')">Обратиться в службу поддержки</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { UiInput } from '~/shared/ui/ui-input/input';
import { useStyle } from '~/shared/lib/style';

const phoneNumber = ref('');

const emits = defineEmits(['get-code']);

function onGetCode() {
  emits('get-code');
}

const { b } = useStyle('edit-phone-number-modal');
</script>

<style scoped lang="scss">
$block: 'edit-phone-number-modal';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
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

  &__phone-number-input {
    margin-top: 20px;
  }

  &__button {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }

  &__agreement-text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__support-text {
    text-align: center;
    margin-top: 16px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include small-desktop {
      margin-top: 20px;
      color: color(amethyst-purple);
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }
}
</style>
