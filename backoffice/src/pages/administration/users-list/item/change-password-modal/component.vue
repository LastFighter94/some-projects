<template>
  <modalDialog
    max-width="540px"
    :visible="visible"
    @update:visible="onUpdateVisible"
  >
    <div :class="b()">
      <div :class="b('title')">{{ $t('page.users-list-item.changingPassword') }}</div>

      <div :class="b('inputs-container')">
        <formInput
          v-model:value="form.password"
          :label="$t('page.users-list-item.password')"
          :placeholder="$t('page.users-list-item.inputPassword')"
          :class="b('input')"
          :type="FormInputTypes.password"
          :rules="rules.password"
          :error-message="errorMessages['password']"
          @blur="validationTouch('password')"
        />

        <formInput
          v-model:value="form.repeatPassword"
          :label="$t('page.users-list-item.repeatPassword')"
          :placeholder="$t('page.users-list-item.inputPassword')"
          :class="b('input')"
          :type="FormInputTypes.password"
          :rules="rules.repeatPassword"
          :error-message="errorMessages['repeatPassword']"
          @blur="validationTouch('repeatPassword')"
        />
        <formError
          v-show="!isPasswordsIdentical"
          :class="b('identic-error')"
          :text="$t('page.users-list-item.passwordsNotIdentical')"
        />
      </div>

      <div :class="b('actions')">
        <formButton
          :view="FormButtonViews.tertiary"
          @click="emit(ChangePasswordModalEvents.updateVisible, false)"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>

        <formButton
          :color="FormButtonColors.blue"
          :disabled="!isPasswordsIdentical || !isValidForm"
          @click="onSave"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';
import { ChangePasswordModalEvents } from './model';
import { useStyle } from '@/utils/style.ts';
import { FormInputTypes } from '@/components/form/input/model.ts';
import { formInput } from '@/components/form/input';
import { formError } from '@/components/form/error';
import { initVuelidate } from '@/utils/validations';
import { translate } from '@/utils/i18n.ts';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';

defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
});

const form = ref({
  password: '',
  repeatPassword: '',
});

const rules = {
  password: ['required'],
  repeatPassword: ['required'],
};

const route = useRoute();
const toastStore = useStatusToastStore();
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isPasswordsIdentical = computed(() => {
  return form.value.password === form.value.repeatPassword;
});

async function onSave() {
  if (!touchForm()) {
    return;
  }

  const successToastText = translate('page.users-list-item.passwordSaved');
  const errorToastText = translate('page.users-list-item.passwordSavedFailed');

  try {
    await api.auth.user.changePassword(Number(route.params.id), {
      password: form.value.password,
    });

    toastStore.addToast({ title: successToastText });
    emit(ChangePasswordModalEvents.updateVisible, false);
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  }
}

const emit = defineEmits(Object.values(ChangePasswordModalEvents));

const { b } = useStyle('user-change-password-modal');

function onUpdateVisible(event: boolean) {
  emit(ChangePasswordModalEvents.updateVisible, event);
}
</script>

<style scoped lang="scss">
$block: user-change-password-modal;

.#{$block} {
  &__title {
    @include fontBold20;
    margin-bottom: 32px;
  }

  &__input {
    margin-bottom: 16px;
  }

  &__actions {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: flex-end;
    margin-top: 74px;
  }

  &__identic-error {
    @include font12;
    line-height: 12px;
    color: color(tertiary-hover-destroy);
    margin: 0;
    position: relative;
    top: -12px;
  }
}
</style>
