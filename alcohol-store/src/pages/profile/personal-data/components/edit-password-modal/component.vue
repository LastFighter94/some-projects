<template>
  <div :class="b()">
    <p :class="b('title')">Изменение пароля</p>
    <p :class="b('text')">Придумайте новый пароль</p>
    <UiInput
      :class="b('current-password')"
      :model-value="form.currentPass"
      input-type="password"
      label="Введите текущий пароль"
      placeholder="Введите пароль"
    />

    <UiInput
      :class="b('new-password')"
      :model-value="form.newPass"
      input-type="password"
      label="Придумайте новый пароль"
      placeholder="Введите пароль"
    />

    <UiInput
      :class="b('reply-new-password')"
      :model-value="form.replyNewPass"
      input-type="password"
      label="Повторите новый пароль"
      placeholder="Повторите пароль"
    />

    <UiButton
      :class="b('button')"
      name="Сохранить изменения"
      :size="BtnSizes.VerySlim"
    />

    <div :class="b('link-button-container')">
      <ButtonLink
        :class="b('link-button')"
        name="Не помню пароль"
        @click="onPasswordRecovery"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import { UiInput } from '~/shared/ui/ui-input/input';
import { useStyle } from '~/shared/lib/style';

const form = reactive({
  currentPass: '',
  newPass: '',
  replyNewPass: '',
});

const emits = defineEmits(['password-recovery']);

function onPasswordRecovery() {
  emits('password-recovery');
}

const { b } = useStyle('edit-password-modal');
</script>

<style scoped lang="scss">
$block: 'edit-password-modal';

.#{$block} {
  width: 100%;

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

  &__current-password {
    margin-top: 20px;
  }

  &__new-password {
    margin-top: 12px;
  }

  &__reply-new-password {
    margin-top: 12px;
  }

  &__button {
    margin-top: 16px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }

  &__link-button-container {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  &__link-button {
    margin-top: 14px;

    @include small-desktop {
      margin-top: 12px;
    }
  }
}
</style>
