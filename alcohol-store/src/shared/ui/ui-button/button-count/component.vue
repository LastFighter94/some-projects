<template>
  <div :class="b(true, { bgColor })">
    <button type="button" :disabled="props.modelValue <= min" @click="decrease">
      -
    </button>
    <input
      type="number"
      :value="inputValue"
      :min="min"
      :max="max"
      :class="b('input')"
      @blur="onBlur"
      @input="onInput"
    />
    <button type="button" :disabled="props.modelValue >= max" @click="increase">
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { ButtonCountBgColors } from '~/shared/ui/ui-button/button-count/model.ts';

const props = defineProps({
  min: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  modelValue: {
    type: Number,
    default: 0,
  },
  bgColor: {
    type: String as PropType<ButtonCountBgColors>,
    default: ButtonCountBgColors.Snowdrift,
  },
});

const emits = defineEmits<{
  (e: 'update:modelValue', value: number): void;
  (e: 'increase', value: number): void;
  (e: 'decrease', value: number): void;
}>();

// Устанавливаем значения min/max по умолчанию (можно менять по желанию)
const min = computed(() => props.min ?? Number.MIN_SAFE_INTEGER);
const max = computed(() => props.max ?? Number.MAX_SAFE_INTEGER);

const inputValue = ref(Number(props.modelValue));

// Следим за внешним обновлением modelValue (например, если родитель меняет)
watch(
  () => props.modelValue,
  (nv) => {
    inputValue.value = nv;
  },
);

// Кнопки увеличения/уменьшения с ограничениями
async function increase() {
  const next = Math.min(props.modelValue + 1, max.value);
  emits('update:modelValue', next);
  emits('increase', next);
}

async function decrease() {
  const next = Math.max(props.modelValue - 1, min.value);
  emits('update:modelValue', next);
  emits('decrease', next);
}

function onInput(e: Event) {
  const rawStr = Number((e.target as HTMLInputElement).value);

  // 1. Не даём начать с двух нулей или с "0X" (и прочими буквами)
  // Разрешены только: "0", "1", "12", "99" и тд.
  // Не разрешены: "01", "0001", "0x", "0abc", "0123"
  // Регулярное выражение допускает только "0" либо положительное число без ведущих нулей
  const isValidFormat = /^(0|[1-9]\d*)?$/.test(String(rawStr));

  if (!isValidFormat) {
    // Оставляем только валидные символы (если хочется чистить)
    // Либо просто return, чтобы не делать emit
    return;
  }

  // 2. Преобразуем к числу, сравниваем с min/max
  const num = Number(rawStr);

  if (num < min.value || num > max.value) {
    emits('update:modelValue', min.value);
  } else {
    emits('update:modelValue', num);
  }
}

function onBlur() {
  // eslint-disable-next-line no-console
  console.log('При потери фокуса срабатывает');
  // emits('update:modelValue', 1);
}

const { b } = useStyle('button-count');
</script>

<style lang="scss" scoped>
$block: button-count;

.#{$block} {
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 29px;
  background: color('light-grey');
  //width: 152px;
  height: 46px;
  justify-content: space-around;
  font-family: Manrope, serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 130%; /* 18.2px */

  @include tablet {
    height: 50px;
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
  }

  &--bgColor--light-grey {
    background-color: color('light-grey');
  }

  &--bgColor--white-tab {
    background-color: color('white-tab');
  }

  &--bgColor--snowdrift {
    background-color: color('snowdrift');
  }
}

button {
  width: 32px;
  height: 32px;
  font-size: 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: none;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
button:hover:not(:disabled) {
  //background: #ddd;
}

input[type='number'] {
  border: none;
  background: transparent;
  outline: none;
  box-shadow: none;
  text-align: center;
  font-size: inherit;
  font-family: inherit;
  color: inherit;
  padding: 0;
  margin: 0;
  width: 46px; // или auto, если не нужен фикс
  min-width: 0;
  appearance: none;
  /* Можно убрать курсор, чтобы его видели только при фокусе, если нужно: */
  // cursor: pointer;
}

/* Чтобы input не подсвечивался на фокусе */
input[type='number']:focus {
  outline: none;
  box-shadow: none;
}
</style>
