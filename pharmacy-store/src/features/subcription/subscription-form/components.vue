<template>
  <div :class="b()">
    <div v-if="!successMessage" :class="b('form')">
      <input :placeholder="$t('subscription.placeholder')" type="text" v-model="email" />
      <button type="button" @click="submit">{{ $t('subscription.subscriptionButton') }}</button>
    </div>

    <div v-if="errorMessage" :class="b('error-message')">
      {{ errorMessage }}
    </div>

    <div v-if="successMessage" :class="b('success-message')">
      {{ successMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { useMindbox } from '@/shared/services/mindbox.ts';

const { b } = useStyle('subscription-form');
const mindbox = useMindbox();

const email = ref('');
const errorMessage = ref('');
const successMessage = ref('');

function submit() {
  errorMessage.value = '';
  successMessage.value = '';

  if (!email.value) {
    errorMessage.value = 'Это поле необходимо заполнить';
    return;
  }

  if (!validateEmail(email.value)) {
    errorMessage.value = 'Введите корректный адрес эл.почты';
    return;
  }

  mindbox.subscribeEmail(email.value);

  successMessage.value = 'Подписка успешно оформлена!';
}

function validateEmail(email: string) {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
}
</script>

<style scoped lang="scss">
$block: subscription-form;

.#{$block} {
  &__form {
    display: flex;
    height: 40px;
    width: 100%;

    @include tablet {
      height: 50px;
      max-width: 400px;
    }
  }

  &__error-message,
  &__success-message {
    color: white;
    margin-top: 10px;
  }

  &__success-message {
    font-size: 18px;
  }

  input {
    @include fontRegular15;

    line-height: 40px;
    padding-left: 25px;
    border-radius: 25px 0 0 25px;
    width: 100%;
    border: 1px solid transparent;
    outline: none;

    @include tablet {
      width: 300px;
    }
  }

  button {
    background: color(secondary);
    color: color(white-light);
    outline: 0;
    border: none;
    cursor: pointer;
    min-width: 120px;
    border-radius: 25px;
    font-weight: 700;
    font-size: 15px;
    line-height: 15px;
    margin-left: -20px;
  }
}
</style>
