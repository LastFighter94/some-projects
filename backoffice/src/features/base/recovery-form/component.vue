<template>
  <div :class="b()">
    <div :class="b('title')">
      {{ $t('feature.recovery-form.title') }}
    </div>

    <formInput
      :class="b('m-top', {
        42: true,
      })"
      :placeholder="$t('feature.recovery-form.login')"
      v-model:value="form.login"
      :error-message="errorMessages['login']"
      @blur="validationTouch('login')"
    />

    <div :class="b('description')">
      {{ $t('feature.recovery-form.description') }}
    </div>

    <formButton
      :class="b('m-top', {
        32: true,
      })"
      block
      :view="FormButtonViews.secondary"
      @click="onClickBack"
    >
      {{ $t('feature.recovery-form.back')}}
    </formButton>

    <formButton
      :class="b('m-top', {
        20: true,
      })"
      block
      :disabled="!isValidForm"
      :is-loading="isLoading"
      @click="onClickSubmit"
    >
      {{ $t('feature.recovery-form.send')}}
    </formButton>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { initVuelidate } from '@/utils/validations';
import { FormButtonViews } from '@/components/form/button/model';
import { RouterNames } from '@/router/model.ts';

const { b } = useStyle('feature-recovery-form');

const router = useRouter();

const isLoading = ref(false);

const form = reactive({
  login: '',
});

const rules = {
  login: ['required'],
};

const { isValidForm, errorMessages, validationTouch } = initVuelidate(rules, form);

function onClickSubmit() {
  isLoading.value = true;

  setTimeout(() => {
    isLoading.value = false;
  }, 3000);
}

function onClickBack() {
  router.push({ name: RouterNames.login });
}
</script>

<style scoped lang="scss">
.feature-recovery-form {
  display: block;

  &__title {
    @include fontBold36;
  }

  &__description {
    @include font12;
    color: color('secondary-gray-3');
    margin-top: 6px;
    width: 291px;
  }

  &__m-top {
    &--24 {
      margin-top: 24px;
    }

    &--20 {
      margin-top: 20px;
    }

    &--32 {
      margin-top: 32px;
    }

    &--42 {
      margin-top: 42px;
    }
  }
}
</style>
