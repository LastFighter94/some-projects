<template>
  <div :class="b('')">
    <div>
      <UiPhoneCodeSquare
        ref="firstRef"
        v-model="firstNumber"
        @keyup="() => secondRef?.focus()"
      />
      <UiPhoneCodeSquare
        ref="secondRef"
        v-model="secondNumber"
        @keyup="() => thirdRef?.focus()"
      />
      <UiPhoneCodeSquare
        ref="thirdRef"
        v-model="thirdNumber"
        @keyup="() => fourthRef?.focus()"
      />
      <UiPhoneCodeSquare ref="fourthRef" v-model="fourthNumber" />
    </div>
    <span :class="b('error')">Неверный код. Попробуйте еще раз.</span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { UiPhoneCodeSquare } from '~/shared/ui/ui-input/phone-code-square';

const { b } = useStyle('auth-phone-number');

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
</script>

<style lang="scss">
$block: 'auth-phone-number';

.#{$block} {
  font-family: Manrope, serif;

  > div {
    display: flex;
    gap: 16px;
  }
  &__error {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    color: color('red-error');
  }
}
</style>
