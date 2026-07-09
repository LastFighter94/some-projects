<template>
  <div :class="b(true, { 'form-sent': formSent })">
    <template v-if="!formSent">
      <h1 :class="b('title')">Обратная связь</h1>
      <h2 :class="b('subtitle')">Благодаря Вам мы становимся лучше!</h2>
      <div :class="b('form')">
        <div :class="b('form-row')">
          <FormSelect
            v-model:value="form.subjectAppeal"
            :options="subjectAppeal.options"
            :size="FormSelectSize.small"
            :placeholder="subjectAppeal.placeholder"
            :title="subjectAppeal.title"
            :required="subjectAppeal.required"
            :error-message="$v.subjectAppeal?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('form-row')">
          <FormSelect
            v-model:value="form.typicalSituation"
            :options="typicalSituation.options"
            :size="FormSelectSize.small"
            :placeholder="typicalSituation.placeholder"
            :title="typicalSituation.title"
            :required="typicalSituation.required"
            :error-message="$v.typicalSituation?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('form-textarea')">
          <FormTextarea
            v-model="form.questionField"
            :placeholder="questionField.placeholder"
            :required="questionField.required"
            :label="questionField.label"
            :error-text="$v.questionField?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('form-file')">
          <FormUploadFile
            :additional-label="'Вы можете приложить скриншот ошибки, фотографию документа и т.д.'"
            :label="'Изображение'"
          />
        </div>
        <div :class="b('input-field')">
          <FeedbackFormInput
            v-model="form.reservationNumber"
            :required="reservationNumber.required"
            :label="reservationNumber.label"
            :additional-label="reservationNumber.additionalLabel"
            :error-text="$v.reservationNumber?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('input-field')">
          <FeedbackFormInput
            v-model="form.bonusCardNumber"
            :required="bonusCardNumber.required"
            :label="bonusCardNumber.label"
            :additional-label="bonusCardNumber.additionalLabel"
            :error-text="$v.bonusCardNumber?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('open-map')">
          <FeedbackOpenMap
            :label="openMapData.label"
            :required="openMapData.required"
            :additional-label="openMapData.additionalLabel"
            @open-map="openMap"
          />
          <div v-if="selectedPharmacy" :class="b('selected-pharmacy')">
            <div :class="b('selected-pharmacy-description')">
              <h3 :class="b('selected-pharmacy-name')">
                {{ selectedPharmacy.name }}
              </h3>
              <p :class="b('selected-pharmacy-address')">
                {{ selectedPharmacy.address }}
              </p>
            </div>
            <p
              :class="b('selected-pharmacy-remove')"
              @click="selectedPharmacy = null"
            >
              <UiIcon
                :name="IconName.CLOSE"
                width="10"
                height="10"
                :class="b('close')"
              />
            </p>
          </div>
        </div>
        <div :class="b('input-field')">
          <FeedbackFormInput
            v-model="form.name"
            :required="name.required"
            :label="name.label"
            :error-text="$v.name?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('input-field')">
          <FeedbackFormInput
            v-model="form.email"
            :required="emailField.required"
            :label="emailField.label"
            :additional-label="emailField.additionalLabel"
            :error-text="$v.email?.$errors[0]?.$message || ''"
          />
        </div>
        <div :class="b('input-field')">
          <FeedbackFormInputPhone
            v-model:value="form.phone"
            :mask="FormInputMasks.phone"
            placeholder="+7 (___)___-__-__"
            :label="phone.label"
            :required="phone.required"
            :additional-label="phone.additionalLabel"
            :error-text="$v.phone?.$errors[0]?.$message || ''"
          />
        </div>

        <FormButton :class="b('action')" @click="submit">Отправить</FormButton>

        <FeedbackMap
          v-if="mapStatus"
          :map-status="mapStatus"
          @close="changeMapStatus"
          @select-pharmacy="selectPharmacy"
        />
      </div>
    </template>
    <FeedbackFormSent v-else />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, defineAsyncComponent } from 'vue';
import { required, email, helpers } from '@vuelidate/validators';
import useVuelidate from '@vuelidate/core';
import { FormTextarea } from '@/shared/ui/form/textarea';
import { FormUploadFile } from '@/shared/ui/upload-file';
import { FeedbackFormSent } from '@/pages/feedback/components/form-sent';
import { FeedbackFormInput } from '@/pages/feedback/components/form-input';
import { FormInputMasks } from '@/shared/ui/form/input';
import { FeedbackFormInputPhone } from '@/pages/feedback/components/form-input-phone';
import { FeedbackOpenMap } from '@/pages/feedback/components/open-map';
import { FormButton } from '@/shared/ui/form/button';
import { IconName, UiIcon } from '@/shared/ui/icon';

import {
  FormSelect,
  FormSelectOption,
  FormSelectSize,
} from '@/shared/ui/form/select';
import { useStyle } from '@/shared/lib/style';
import { FeedbackForm } from '@/pages/feedback/components/model';
import { ILocalStore } from '@/entities/stores/model';

const FeedbackMap = defineAsyncComponent(
  () => import('@/pages/feedback/components/feedback-map/component.vue'),
);

const cardNumberRegex = /^[0-9]+$/;
const minCardLength = 13;
const maxCardLength = 13;
const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
const errorTextEmpty = 'Это поле необходимо заполнить';
const correctEmailText = 'Введите корректный адрес эл.почты';
const errorOnlyNumbers = 'Введите только цифры.';
const errorPhoneMask = 'Укажите номер телефона в формате +7 (ххх) ххх-хх-хх';
const minCardText = `Должно быть не менее ${minCardLength} символов.`;
const maxCardText = `Нельзя вводить более ${maxCardLength} символов.`;

const mapStatus = ref(false);
const selectedPharmacy = ref<ILocalStore | null>(null);
const formSent = ref(false);

const form = reactive({
  subjectAppeal: '',
  typicalSituation: '',
  questionField: '',
  reservationNumber: '',
  bonusCardNumber: '',
  name: '',
  email: '',
  phone: '',
});

const validations = computed(() => ({
  subjectAppeal: {
    required: helpers.withMessage(errorTextEmpty, required),
  },
  typicalSituation: {
    required: helpers.withMessage(errorTextEmpty, required),
  },
  questionField: {
    required: helpers.withMessage(errorTextEmpty, required),
  },
  reservationNumber: {
    required: helpers.withMessage(errorTextEmpty, required),
  },
  bonusCardNumber: {
    required: helpers.withMessage(errorTextEmpty, required),
    numeric: helpers.withMessage(errorOnlyNumbers, (value: string) =>
      cardNumberRegex.test(value),
    ),
    minLength: helpers.withMessage(
      minCardText,
      (value: string) => value.length >= minCardLength,
    ),
    maxLength: helpers.withMessage(
      maxCardText,
      (value: string) => value.length <= maxCardLength,
    ),
  },
  name: {
    required: helpers.withMessage(errorTextEmpty, required),
  },
  email: {
    required: helpers.withMessage(errorTextEmpty, required),
    email: helpers.withMessage(correctEmailText, email),
  },
  phone: {
    required: helpers.withMessage(errorTextEmpty, required),
    validFormat: helpers.withMessage(errorPhoneMask, (value: string) =>
      phoneRegex.test(value),
    ),
  },
}));

const subjectAppealOptions: FormSelectOption[] = [
  {
    label: 'Обслуживание в аптеке',
    value: 'service in the pharmacy',
  },
  {
    label: 'Интернет-заказ',
    value: 'online order',
  },
  {
    label: 'Бонусная программа',
    value: 'bonus program',
  },
  {
    label: 'Выразить благодарность',
    value: 'express gratitude',
  },
  {
    label: 'Другая тема',
    value: 'another topic',
  },
  {
    label: 'Вопрос по чеку',
    value: 'question about the check',
  },
];

const typicalSituationOptions: FormSelectOption[] = [
  {
    label: 'Не этичное поведение',
    value: 'unethical behavior',
  },
  {
    label: 'Режим работы аптеки',
    value: 'pharmacy opening hours',
  },
  {
    label: 'Качество товара/Срок годности/Дозировка',
    value: 'product quality/expiration date/dosage',
  },
  {
    label: 'Вопрос по цене',
    value: 'question about price',
  },
];

const subjectAppeal: FeedbackForm = reactive({
  title: 'Тема обращения',
  required: true,
  options: subjectAppealOptions,
  placeholder: 'Выберите тему вашего обращения',
});

const typicalSituation: FeedbackForm = reactive({
  title: 'Типовая ситуация',
  required: true,
  options: typicalSituationOptions,
  placeholder: 'Выберите типовую ситуацию',
});

const questionField: FeedbackForm = reactive({
  label: 'Введите вопрос',
  required: true,
  placeholder:
    'Напишите, пожалуйста, причину обращения или подробно расскажите о проблеме. Вы можете также приложить файл со снимком экрана',
});

const reservationNumber: FeedbackForm = reactive({
  label: 'Номер брони',
  required: true,
  additionalLabel: 'Укажите, если обращение связано с исполнением заказа',
});

const bonusCardNumber: FeedbackForm = reactive({
  label: 'Номер бонусной карты',
  required: true,
  additionalLabel: 'Укажите, если обращение связано с программой лояльности',
});

const openMapData: FeedbackForm = reactive({
  label: 'Аптека',
  required: true,
  additionalLabel: 'Выберите аптеку на карте, с которой связано обращение',
  errorText: '',
});

const name: FeedbackForm = reactive({
  label: 'Имя',
  required: true,
  errorText: '',
});

const emailField: FeedbackForm = reactive({
  value: '',
  label: 'E-mail',
  required: true,
  additionalLabel: 'Укажите для получения ответа по электронной почте',
});

const phone: FeedbackForm = reactive({
  value: '',
  label: 'Телефон',
  required: true,
  additionalLabel: ' Укажите для получения ответа по телефону',
});

function changeMapStatus() {
  mapStatus.value = !mapStatus.value;
}

function openMap() {
  mapStatus.value = true;
}

function selectPharmacy(pharmacy: ILocalStore) {
  selectedPharmacy.value = pharmacy;
}

function submit() {
  $v.value.$touch();
  if ($v.value.$invalid) {
    return;
  }

  formSent.value = true;
}

const $v = useVuelidate(validations, form);

const { b } = useStyle('feedback-widget');
</script>

<style scoped lang="scss">
$block: 'feedback-widget';

.#{$block} {
  margin-bottom: 50px;

  &--form-sent {
    border: none !important;
  }

  &__selected-pharmacy {
    display: flex;
    align-items: center;
    margin-top: 10px;

    @include tablet {
      width: max-content;
    }
  }

  &__selected-pharmacy-name {
    @include fontBoldRegular;
  }

  &__selected-pharmacy-address {
    @include fontCapture;
    color: color(grey-nobel);

    @include tablet {
      @include fontBoldRegular;
    }
  }

  &__selected-pharmacy-remove {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    margin-left: 20px;
    border: 1px solid #333;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #333;
  }

  &__form-row,
  &__form-textarea {
    @include tablet {
      width: 50%;
    }
  }

  &__input-field,
  &__open-map {
    margin-bottom: 15px;
  }

  &__form-row {
    &:first-child {
      margin-bottom: 5px;
    }

    &:not(:first-child) {
      margin: 15px 0 5px;
    }
  }

  &__form-textarea {
    margin: 15px 0 15px;
  }

  &__action {
    height: 42px;
  }
}

.#{$block}--theme--gz {
  padding: 15px 10px;

  @include tablet {
    border: 1px solid color(grey-concrete);
    padding: 20px 24px;
  }
  .#{$block} {
    &__title {
      @include fontMedH3Little;
      margin-bottom: 15px;

      @include tablet {
        @include fontMed34;
        margin-bottom: 20px;
        line-height: normal;
      }
    }

    &__subtitle {
      @include fontCapture;
      margin-bottom: 26px;

      @include tablet {
        @include fontRegular;
      }
    }
  }
}

.#{$block}--theme--366 {
  padding: 15px 30px;
  .#{$block} {
    &__title {
      @include fontMedH3Little;
      margin-bottom: 15px;

      @include tablet {
        @include fontMedH1;
        margin-bottom: 20px;
        line-height: normal;
      }
    }

    &__subtitle {
      @include fontCapture;
      margin-bottom: 25px;
    }
  }
}
</style>
