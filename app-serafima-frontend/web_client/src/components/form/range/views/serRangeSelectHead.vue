<template>
  <div :class="['header flex', { close: !showMode }]">
    <div class="flex flex-center">
      <input
        ref="inputFrom"
        v-model="from"
        type="text"
        class="date-input"
        :class="{ invalid: checkInvalid(from) }"
        placeholder="DD.MM.YYYY"
        maxlength="10"
        @input="maskInput"
        @change="change('from')"
        @keydown.enter="change('from')"
      />
      <span class="separator">–</span>
      <input
        ref="inputTo"
        v-model="to"
        type="text"
        class="date-input"
        placeholder="DD.MM.YYYY"
        maxlength="10"
        @input="maskInput"
        @change="change('to')"
        @keydown.enter="change('to')"
      />
    </div>
    <div class="flex flex-center icon-wrapper" @click="emit('open')">
      <q-icon
        name="event"
        class="cursor-pointer"
        size="26px"
        color="secondary"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

import { ref, onMounted, watch } from 'vue';

const emit = defineEmits(['update:modelValue', 'open', 'change']);

const props = defineProps<{
  modelValue: [string | null, string | null];
  showMode?: boolean;
}>();

const from = ref<null | string>(null);
const to = ref<null | string>(null);

const inputFrom = ref();
const inputTo = ref();

function change(key: 'from' | 'to') {
  if (key === 'from') {
    setTimeout(() => {
      inputTo.value?.focus();
    }, 100);
  }
  if (key === 'to') {
    setTimeout(() => {
      inputTo.value?.blur();
    }, 100);
  }
  if (from.value && to.value) {
    const fromString = dayjs(from.value, 'DD.MM.YYYY').format('YYYY-MM-DD');
    const toString = dayjs(to.value, 'DD.MM.YYYY').format('YYYY-MM-DD');
    emit('change', [fromString, toString]);
  }
}

function setDefaultDate() {
  if (props.modelValue?.[0]) {
    const fromValue = props.modelValue[0] as string;
    if (dayjs(fromValue).isValid()) {
      from.value = dayjs(fromValue).format('DD.MM.YYYY');
    } else {
      from.value = null;
    }
  }
  if (props.modelValue?.[1]) {
    const toValue = props.modelValue[1] as string;
    if (dayjs(toValue).isValid()) {
      to.value = dayjs(toValue).format('DD.MM.YYYY');
    } else {
      to.value = null;
    }
  }
}

function checkInvalid(value: string | null) {
  const regex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(\d{4})$/;
  return value && !regex.test(value) && dayjs(value).isValid();
}

function maskInput(e: Event) {
  const target = e.target as HTMLInputElement;
  const inputValue = target.value;
  let value = inputValue.replace(/\D/g, '');

  if (value.length > 2) value = `${value.slice(0, 2)}.${value.slice(2)}`;
  if (value.length > 5) value = `${value.slice(0, 5)}.${value.slice(5)}`;
  if (value.length > 10) value = value.slice(0, 10);

  if (target.value !== value) {
    target.value = value;
  }
}

onMounted(() => {
  setDefaultDate();
});

watch(() => props.modelValue, setDefaultDate);
watch([from, to], () => {
  if (from.value && to.value) {
    const fromDate = dayjs(from.value, 'DD.MM.YYYY');
    const toDate = dayjs(to.value, 'DD.MM.YYYY');
    if (fromDate.isValid() && toDate.isValid()) {
      emit('update:modelValue', [
        fromDate.format('YYYY-MM-DD'),
        toDate.format('YYYY-MM-DD'),
      ]);
    }
  }
});
</script>

<style scoped lang="scss">
.header {
  overflow: hidden;
  word-wrap: none;
  width: 100%;
  height: 40px;
  border-radius: 4px;
}
.header.close {
  padding: 0px 4px;
  input.date-input {
    width: 70px;
    font-size: 12px;
    padding: 2px;
  }
  .separator {
    font-size: 12px;
    padding: 0 2px;
  }
  .icon-wrapper {
    width: 34px;
  }
}

.icon-wrapper {
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: auto;
  margin-right: 4px;
}

input.date-input {
  width: 110px;
  height: 30px;
  padding: 8px;
  font-size: 14px;
  border: none;
  outline: none;
  border-bottom: 2px solid transparent;
  transition: border-color 0.3s ease;
  text-align: center;
  color: $secondary;

  &:focus {
    border-bottom: 2px solid $tertiary; /* Зеленая граница в фокусе */
  }

  &.invalid {
    border-bottom: 2px solid red; /* Красная граница при ошибке */
  }
}
</style>
