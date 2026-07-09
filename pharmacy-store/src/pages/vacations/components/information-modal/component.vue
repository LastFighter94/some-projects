<template>
  <div :class="b(true)">
    <ModalDialog
      :show="isModalOpened"
      min-height="420px"
      max-width="560px"
      container-class-name="vacations-information-modal"
      border-radius="10px"
      :is-fullscreen="{ mobile: true }"
      @close="closeDialog"
    >
      <template #content>
        <div :class="b('information-block')">
          <div :class="b('information-inner')">
            <div>
              <p :class="b('title')">Оставьте свою информацию</p>
              <p :class="b('sub-title')">Мы с вами свяжемся</p>
            </div>
            <div :class="b('form-block')">
              <FormInput
                v-model:value="form.name"
                placeholder="ФИО"
                :size="FormInputSizes.small"
                without-border
              />
              <FormInput
                v-model:value="form.profession"
                placeholder="Профессия"
                :size="FormInputSizes.small"
                without-border
              />
              <FormInput
                v-model:value="form.phone"
                placeholder="Телефон"
                :size="FormInputSizes.small"
                without-border
                :mask="FormInputMasks.phone"
              />
              <div :class="b('terms')">
                <FormCheckbox
                  :value="form.termsValue"
                  @update:value="changeTermsValue"
                />
                Соглашаюсь с политикой конфиденциальности
              </div>
              <div :class="b('action')">
                <FormButton
                  :style-type="ButtonStyle.BLACK"
                  :size="ButtonSize.SMALL"
                  @click="closeDialog"
                >
                  Отправить заявку
                </FormButton>
              </div>
            </div>
            <div />
          </div>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import {
  FormInputSizes,
  FormInput,
  FormInputMasks,
} from '@/shared/ui/form/input';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';

const emit = defineEmits(['close-modal']);

defineProps({
  isModalOpened: {
    type: Boolean,
    default: false,
  },
});

const form = ref({
  name: '',
  profession: '',
  phone: '',
  termsValue: true,
});

function changeTermsValue() {
  form.value.termsValue = !form.value.termsValue;
}

function closeDialog() {
  emit('close-modal');
}

const { b } = useStyle('information-modal');
</script>

<style scoped lang="scss">
$block: 'information-modal';

.#{$block} {
  &__information-block {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 72px 84px;
    margin-top: -10px;
  }

  &__information-inner {
    max-width: 390px;
    width: 100%;
    height: max-content;
  }

  &__title {
    font-size: 26px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 10px;
  }

  &__sub-title {
    font-size: 18px;
    font-weight: 400;
    text-align: center;
    margin-bottom: 24px;
  }

  &__form-block {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__terms {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 5px;
    @include fontCapture(19px);
  }

  &__action {
    max-width: 200px;
    align-self: center;
  }

  &__modal {
    display: none;
  }
}

:global(.vacations-information-modal) {
  background-image: url('/vacation/modal-background.jpg');
  background-size: cover;
  background-position: center;
}
</style>
