import type { Ref, ComputedRef } from 'vue';
import { computed, isRef, ref } from 'vue';
import { required, email, helpers } from '@vuelidate/validators';
import type { Validation, ValidationArgs } from '@vuelidate/core';
import { useVuelidate } from '@vuelidate/core';
import cloneDeep from 'lodash/cloneDeep';
import get from 'lodash/get';
import { translate } from '@/utils/i18n';
import phoneValidation from '@/utils/validations/phoneValidation';
import colorValidation from '@/utils/validations/colorValidation.ts';
import { itterateByObject } from '@/helpers/object.ts';
import fileImageValidation from '@/utils/validations/fileImageValidation.ts';
import requiredArrayValidation from '@/utils/validations/requiredArrayValidation.ts';
import urlPathValidation from '@/utils/validations/urlPathValidation.ts';
import timezoneValidation from '@/utils/validations/timezoneValidation.ts';

type ToRefs <T> = { [K in keyof T]: Ref<T[K]> };

export type Rules = {
  [key: string]: RuleItem
}

export type RuleItem = Array<string> | Rules

interface ValidationRules {
  [key: string]: object
}

function applyRules(rules: Array<string>) {
  const config: ValidationRules = {
    required: helpers.withMessage(translate('rule.required'), required),
    requiredArray: helpers.withMessage(translate('rule.required'), requiredArrayValidation),
    email: helpers.withMessage(translate('rule.email'), email),
    phone: helpers.withMessage(translate('rule.phone'), phoneValidation),
    color: helpers.withMessage(translate('rule.color'), colorValidation),
    fileImage: helpers.withMessage(translate('rule.fileImage'), fileImageValidation),
    urlPath: helpers.withMessage(translate('rule.urlPath'), urlPathValidation),
    timeZone: helpers.withMessage(translate('rule.timezone'), timezoneValidation),
  };

  return rules.reduce((acc: ValidationRules, rule: string) => {
    if (config[rule]) {
      acc[rule] = config[rule];
    }

    return acc;
  }, {} as ValidationRules);
}

function getError<T>(validation: Ref<Validation<ValidationArgs<T>>>, field: string): string {
  const validationField = get(validation.value, field);

  if (!validationField) {
    return '';
  }

  const errors = validationField.$errors;

  if (errors.length) {
    return errors[0].$message;
  }

  return '';
}

export function initVuelidate<
  // eslint-disable-next-line no-use-before-define
  T extends {[key in keyof Vargs]: any},
  Vargs extends Rules
>(rules: Vargs | ComputedRef<Vargs>, state: T | Ref<T> | ToRefs<T>) {
  let deepRules = cloneDeep(isRef(rules) ? rules.value : rules);

  const validationsArgs = computed(() => {
    deepRules = cloneDeep(isRef(rules) ? rules.value : rules);
    const data = cloneDeep(deepRules);

    // eslint-disable-next-line no-restricted-syntax
    itterateByObject(data, (object, key) => {
      const val = object[key];

      if (Array.isArray(val)) {
        // @ts-ignore:next-line
        object[key] = applyRules(val);
      }
    });

    return data;
  });

  const v$ = useVuelidate(validationsArgs, state);

  const isValidForm: ComputedRef<boolean> = computed(() => !v$.value.$invalid);

  // объект полей с ошибками
  const recalcErrorMessages = ref(0);
  let recalcErrorMessagesData: {[key: string]: string} = {};
  const errorMessages: ComputedRef<{[key: string]: string}> = computed(() => {
    const errors = {};
    const errId = `fake_${recalcErrorMessages.value}`;

    recalcErrorMessagesData[errId] = 'de12';
    recalcErrorMessagesData = {};

    itterateByObject(deepRules, (object, key, fullPath) => {
      // @ts-ignore:next-line
      errors[fullPath] = getError<typeof rules>(v$, fullPath);
    });

    return errors;
  });

  // возвращает процент заполнения обязательных полей
  const currentPercent = computed(() => {
    const keys: Array<string> = [];
    const errId = `fake_${recalcErrorMessages.value}`;

    recalcErrorMessagesData[errId] = 'de12';
    recalcErrorMessagesData = {};

    itterateByObject(deepRules, (object, key, fullPath) => {
      const val = object[key];

      if (Array.isArray(val) && val.includes('required')) {
        keys.push(fullPath);
      }
    });

    const validCount = keys.reduce((acc, field) => {
      const validationField = get(v$.value, field);

      if (validationField && validationField.required && !validationField.required.$invalid) {
        acc += 1;
      }

      return acc;
    }, 0);

    if (!keys.length) {
      return isValidForm.value ? 100 : 0;
    }

    return Math.round((validCount * 100) / keys.length);
  });

  // затронули какое-то поле - запустим валидацию и ошибки покажем
  function validationTouch(field: string) {
    const validationField = get(v$.value, field);

    if (validationField && typeof validationField.$touch === 'function') {
      validationField.$touch();
    }

    recalcErrorMessages.value += 1;
  }

  // нажали кнопку отправить - запустим валидацию на всей форме
  function touchForm(): boolean {
    if (v$.value && typeof v$.value.$touch === 'function') {
      v$.value.$touch();
    }

    recalcErrorMessages.value += 1;

    return isValidForm.value;
  }

  function resetValidation() {
    v$.value.$reset();
    recalcErrorMessages.value += 1;
  }

  // иногда приходится вручную проталкивать
  function recalcComputed() {
    recalcErrorMessages.value += 1;
  }

  return {
    v$,
    isValidForm,
    errorMessages,
    currentPercent,

    validationTouch,
    touchForm,
    resetValidation,
    recalcComputed,
  };
}
