<template>
  <div :class="b(true)">
    <div :class="b('select-container')">
      <FormSelect
        v-model:value="currentDay"
        :options="days"
        :size="FormSelectSize.small"
        :dropdown-width="80"
        :disabled="disabled"
        @update:value="onDateChanged"
      />
    </div>

    <div :class="b('select-container')">
      <FormSelect
        v-model:value="currentMonth"
        :options="months"
        :size="FormSelectSize.small"
        :dropdown-width="120"
        :disabled="disabled"
        @update:value="onDateChanged"
      />
    </div>

    <div :class="b('select-container')">
      <FormSelect
        v-model:value="currentYear"
        :options="years"
        :size="FormSelectSize.small"
        :dropdown-width="80"
        :disabled="disabled"
        @update:value="onDateChanged"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, Ref, ref, computed } from 'vue';
import {
  FormSelect,
  FormSelectOption,
  FormSelectSize,
} from '@/shared/ui/form/select';
import { useStyle } from '@/shared/lib/style';
import {
  DateSelectsPickerEvents,
  monthsOptions,
} from '@/shared/ui/form/date-selects-picker/model';

const emit = defineEmits(Object.values(DateSelectsPickerEvents));

const props = defineProps({
  /**
   * Дата в формате YYYY-MM-DD
   */
  value: {
    type: String,
    default: () => '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('date-selects-picker');

const days: Ref<FormSelectOption[]> = ref([]);
const months: FormSelectOption[] = monthsOptions;

const currentDay = ref('');
const currentMonth = ref('');
const currentYear = ref('');

const years = computed(() => {
  const currentYear = new Date().getFullYear();

  return Array.from({ length: 101 }, (_, index) => ({
    label: `${currentYear - index}`,
    value: formNumber(`${currentYear - index}`),
  }));
});

onMounted(() => {
  if (props.value) {
    parseDate();
  }

  setDays();
});

watch([currentMonth, currentYear], () => {
  setDays();
});

function setDays() {
  // если нет года или месяца - выводим 31 день
  if (!currentYear.value || !currentMonth.value) {
    days.value = Array.from({ length: 31 }, (_, index) => ({
      label: formNumber(`${index + 1}`),
      value: formNumber(`${index + 1}`),
    }));

    return;
  }

  const daysCount =
    32 -
    new Date(
      Number(currentYear.value),
      Number(currentMonth.value) - 1,
      32,
    ).getDate();

  days.value = Array.from({ length: daysCount }, (_, index) => ({
    label: formNumber(`${index + 1}`),
    value: formNumber(`${index + 1}`),
  }));
}

function parseDate() {
  const [year, month, day] = props.value.split('-').map(Number);
  currentDay.value = formNumber(String(day));
  currentMonth.value = formNumber(String(month));
  currentYear.value = String(year);

  setDays();
}

function formNumber<T extends string | number>(number: T): T {
  return Number(number) > 9 ? number : (`0${number}` as T);
}

function onDateChanged() {
  if (currentDay.value && currentMonth.value && currentYear.value) {
    emit(
      DateSelectsPickerEvents.updateValue,
      [currentYear.value, currentMonth.value, currentDay.value].join('-'),
    );
  }
}
</script>

<style scoped lang="scss">
$block: date-selects-picker;

.#{$block} {
  display: flex;
  gap: 7.5px;

  &__select-container {
    width: fit-content;
    min-width: 80px;

    :deep(.form-select__active-label--selected-value) {
      color: color(black-dark);
    }

    //:deep(.utility-infinity-scroll__slot-content),
    //:deep(.form-select__items) {
    //  max-height: 215px !important;
    //}
  }
}
</style>
