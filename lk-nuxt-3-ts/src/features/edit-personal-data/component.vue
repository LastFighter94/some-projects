<template>
  <div :class="b('')">
    <UiInput
      v-for="(input, index) in userInputs"
      :key="index"
      v-model="input.model.value"
      :label="input.label"
      :placeholder="input.placeholder"
      :error-text="''"
      autocomplete="on"
      :input-type="input.type"
      width="100%"
    />
    <!--    :with-icon="true"-->
    <!--    :is-disabled="true"-->
    <!--    замки в inputs - по следующим props активируются - можно сделать иначе-->

    <UiInput
      v-model="phone"
      label="Номер телефона"
      placeholder="+7 (999) 999-99-99"
      :error-text="phoneNumberErrorText"
      :error="isPhoneNumberError"
      :preset="!!phone"
      autocomplete="on"
      :input-type="'phone'"
      :with-icon="true"
      :width="'100%'"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { type FormInputTypes } from '~/shared/ui/input/model.ts';
import { UiInput } from '~/shared/ui/input';

// const emit = defineEmits(['canConfirm']);

const { b } = useStyle('delete-personal-data-modal-content');

const saveData = () => {
  console.log('save внутри EditPersonalDataContent - если понадобится');
  // тут логика сохранения
};

defineExpose({
  saveData,
});

const userNameStr = ref<string>('');
const userFirstNameStr = ref<string>('');
const userFatherNameStr = ref<string>('');
const userEmailStr = ref<string>('');
// const userEmailStr = ref<string>('');
const userCity = ref<string>('');
const userCompany = ref<string>('');

const userInputs = [
  {
    model: userFirstNameStr,
    placeholder: 'Ваша фамилия',
    label: 'Фамилия',
    type: 'text' as FormInputTypes,
  },
  {
    model: userNameStr,
    placeholder: 'Ваше имя',
    label: 'Имя',
    type: 'text' as FormInputTypes,
  },
  {
    model: userFatherNameStr,
    placeholder: 'Ваше отчество',
    label: 'Отчество',
    type: 'text' as FormInputTypes,
  },
  {
    model: userEmailStr,
    placeholder: 'Электронная почта',
    label: 'Почта',
    type: 'email' as FormInputTypes,
  },
  {
    model: userCity,
    placeholder: 'Город',
    label: 'Город',
    type: 'text' as FormInputTypes,
  },
  {
    model: userCompany,
    placeholder: 'Компания',
    label: 'Компания',
    type: 'email' as FormInputTypes,
  },
];

const phone = ref<string>('');
const isPhoneNumberError = ref<boolean>(false);
const phoneNumberErrorText = ref<string>('');
</script>

<style scoped lang="scss">
$block: 'delete-personal-data-modal-content';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
