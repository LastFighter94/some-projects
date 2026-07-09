<template>
  <div :class="b()">
    <p :class="b('title')">Заказать звонок</p>
    <p :class="b('text')">
      Оставьте имя и номер телефона, наш менеджер свяжется с вами в течение 20
      минут
    </p>

    <div :class="b('inputs')">
      <UiInput
        label="Имя*"
        :model-value="userName"
        input-type="text"
        placeholder="Введите свое имя"
      />
      <UiInput
        label="Номер телефона*"
        :model-value="userPhoneNumber"
        input-type="text"
        placeholder="Введите номер"
      />
    </div>

    <UiButton
      :class="b('button')"
      name="Отправить"
      :size="BtnSizes.VerySlim"
      @click="onSend"
    />

    <p :class="b('consent-text')">
      Нажимая кнопку, я даю согласие на
      <NuxtLink to="#" :class="b('link')">
        обработку персональных данных
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiInput } from '~/shared/ui/ui-input/input';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const userName = ref('');
const userPhoneNumber = ref('');

const emits = defineEmits(['send']);

function onSend() {
  emits('send');
}

const { b } = useStyle('request-call');
</script>

<style scoped lang="scss">
$block: 'request-call';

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
    line-height: 130%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__inputs {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__button {
    margin-top: 15px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      margin-top: 20px;
      height: 50px;
    }
  }

  &__consent-text {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      line-height: 130%;
    }
  }

  &__link {
    text-decoration: none;
    color: color(amethyst-purple);
    font-weight: 600;
  }
}
</style>
