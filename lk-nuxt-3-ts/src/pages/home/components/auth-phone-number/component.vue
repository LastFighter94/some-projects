<template>
  <div :class="b('')">
    <div>
      <UiPhoneCodeSquare
        ref="firstRef"
        v-model="firstNumber"
        :error="props.error"
        @keyup="() => secondRef?.focus()"
      />
      <UiPhoneCodeSquare
        ref="secondRef"
        v-model="secondNumber"
        :error="props.error"
        @keyup="() => thirdRef?.focus()"
      />
      <UiPhoneCodeSquare
        ref="thirdRef"
        v-model="thirdNumber"
        :error="props.error"
        @keyup="() => fourthRef?.focus()"
      />
      <UiPhoneCodeSquare
        ref="fourthRef"
        v-model="fourthNumber"
        :error="props.error"
      />
    </div>
    <span :class="b('error')">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { UiPhoneCodeSquare } from '~/shared/ui/phone-code-square';

const props = defineProps<{
  error?: string;
  refreshTimes: number;
}>();

const { b } = useStyle('auth-phone-number');

const emit = defineEmits<{
  (e: 'complete', code: string): void;
}>();

// значения
const firstNumber = ref<number>();
const secondNumber = ref<number>();
const thirdNumber = ref<number>();
const fourthNumber = ref<number>();

const firstRef = ref<{ focus: () => void }>();
const secondRef = ref<{ focus: () => void }>();
const thirdRef = ref<{ focus: () => void }>();
const fourthRef = ref<{ focus: () => void }>();

onMounted(() => {
  // 👉 теперь можно вызвать focus напрямую
  firstRef.value?.focus();
});

watch(
  [firstNumber, secondNumber, thirdNumber, fourthNumber],
  ([a, b, c, d]) => {
    if (a != null && b != null && c != null && d != null) {
      emit('complete', `${a}${b}${c}${d}`);
    }
  },
);

watch(
  () => props.refreshTimes,
  (val) => {
    if (val > 0) {
      // очищаем поля
      firstNumber.value = undefined;
      secondNumber.value = undefined;
      thirdNumber.value = undefined;
      fourthNumber.value = undefined;

      // ставим фокус снова на первый input
      nextTick(() => {
        firstRef.value?.focus();
      });
    }
  },
);
</script>

<style lang="scss">
$block: 'auth-phone-number';

.#{$block} {
  text-align: center;

  > div {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  &__error {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    color: color('border-accent-error-default');
    margin: 6px 0;
    display: block;
  }
}
</style>
