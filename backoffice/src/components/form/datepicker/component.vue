<template>
  <div :class="b()">
    <modalDropdown
      ref="dropdownRef"
      width="100%"
      placement="bottom"
      :class="b('dropdown')"
    >
      <formInput
        :label="label"
        :placeholder="placeholder"
        :error-message="errorMessage || minMaxDateError"
        :rules="rules"
        :tooltip-text="tooltipText"
        icon="calendar"
        mask="##.##.####"
        :disabled="disabled"
        :month-change-on-scroll="false"
        :value="stringLocalValue"
        @update:value="onChangeStringValue"
      />
      <template #popper>
        <VueDatePicker
          ref="datepicker"
          v-model="localValue"
          inline
          auto-apply
          :enable-time-picker="false"
          :format-locale="ru"
          locale="ru"
          cancel-text="Отменить"
          select-text="Подтвердить"
          :min-date="minDate"
          :max-date="maxDate"
          :clearable="false"
          @update:modelValue="emitUpdateValue(true)"
        />
      </template>
    </modalDropdown>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, PropType } from 'vue';
import { ru } from 'date-fns/locale';
import VueDatePicker, { DatePickerInstance } from '@vuepic/vue-datepicker';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import '@vuepic/vue-datepicker/dist/main.css';
import { FormDatepickerEvents, FormDatePickerValue } from '@/components/form/datepicker/model.ts';
import { modalDropdown } from '@/components/modal/dropdown';
import { formatDate } from '@/helpers/date.ts';
import { RuleItem } from '@/utils/validations';
import { translate } from '@/utils/i18n.ts';

const props = defineProps({
  value: {
    type: [Date, String] as PropType<FormDatePickerValue>,
    default: null,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Плейсхолдер
   */
  placeholder: {
    type: String,
    default: '',
  },
  /**
   * Сообщение об ошибке
   */
  errorMessage: {
    type: String,
    default: '',
  },
  /**
   * Заблокировать
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<RuleItem>,
    default: () => [],
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Минимально допустимая дата
   */
  minDate: {
    type: [Date, String] as PropType<Date | string>,
    default: null,
  },
  /**
   * Максимально допустимая дата
   */
  maxDate: {
    type: [Date, String] as PropType<Date | string>,
    default: null,
  },
});

const localValue = ref<FormDatePickerValue>(props.value);
const dropdownRef = ref<InstanceType<typeof modalDropdown> | null>(null);
const datepicker = ref<DatePickerInstance>(null);
const minMaxDateError = ref('');

const stringLocalValue = computed(() => {
  return localValue.value ? formatDate(localValue.value, 'DD.MM.YYYY') : '';
});

watch(() => props.value, (newValue: FormDatePickerValue) => {
  localValue.value = newValue;
});

function emitUpdateValue(closeModal = true) {
  emit(FormDatepickerEvents.updateValue, localValue.value);

  if (dropdownRef.value && closeModal) {
    dropdownRef.value.close();
  }
}

function onChangeStringValue(value: string) {
  const [day, month, year] = value.split('.');
  const date = localValue.value as Date || new Date();

  if (value === '') {
    localValue.value = null;
    emitUpdateValue(false);
  }

  // дату ввели
  if (day && day.length === 2) {
    date.setDate(Number(day));
  }

  // месяц ввели
  if (month && month.length === 2) {
    date.setMonth(Number(month) - 1);
  }

  // year ввели
  if (year && year.length === 4) {
    date.setFullYear(Number(year));
    localValue.value = new Date(date);

    // Проверка на minDate и maxDate
    if (props.minDate && localValue.value < new Date(props.minDate)) {
      minMaxDateError.value = `${translate('datePicker.minDateError')} ${formatDate(new Date(props.minDate), 'DD.MM.YYYY')}`;
      localValue.value = new Date(props.minDate);
    } else if (props.maxDate && localValue.value > new Date(props.maxDate)) {
      minMaxDateError.value = `${translate('datePicker.maxDateError')} ${formatDate(new Date(props.maxDate), 'DD.MM.YYYY')}`;
      localValue.value = new Date(props.maxDate);
    } else {
      minMaxDateError.value = '';
    }

    emitUpdateValue(false);
  }
}

const emit = defineEmits(Object.values(FormDatepickerEvents));
const { b } = useStyle('form-datepicker');
</script>

<style scoped lang="scss">
.form-datepicker {
  display: block;

  &__dropdown {
    display: block;
  }
}
</style>

<style lang="scss">
.dp__calendar_header_separator {
  display: none;
}

.dp__calendar_header_item {
  font-weight: 400;
  color: color(secondary-gray-4);
}

.dp__menu {
  border-radius: 8px;
}
</style>
