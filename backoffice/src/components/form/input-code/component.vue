<template>
  <div :class="b()">
    <formLabel
      :label="$t('ui.code-input.label')"
    />

    <div ref="inputCodeWrapper" :class="b('input-wrapper')">
      <formInput
        v-for="i in inputCounts"
        :key="i"
        :class="b('input')"
        :can-clear="false"
        :data-selenium-id="dataSeleniumId"
        v-model:value="values[i - 1]"
        :autofocus="i === 0"
        maxlength="1"
        @keydown.stop="handleKeyDown($event, i)"
      /></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';
import { formInput } from '@/components/form/input';
import { FormInputCodeEvents } from './models';

defineProps({
  value: {
    type: String,
    default: '',
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

const inputCounts = 6;

const { b } = useStyle('form-input-code');

const emit = defineEmits(Object.values(FormInputCodeEvents));

const values = ref<string[] | null[]>([]);

const inputCodeWrapper = ref<HTMLDivElement | null>(null);

function isFilled() {
  return !values.value.some((item) => item === null || item === undefined);
}

function handleKeyDown(event: KeyboardEvent, index: number) {
  if (event.key !== 'Tab'
        && event.key !== 'ArrowRight'
        && event.key !== 'ArrowLeft'
  ) {
    event.preventDefault();
  }

  if (event.key === 'Backspace') {
    values.value[index - 1] = null;

    if (index !== 0) {
      inputCodeWrapper.value?.children[index - 2]?.querySelector('input')?.focus();
    }

    emit(FormInputCodeEvents.updateValue, values.value.join(''));

    return;
  }

  if ((/^([0-9])$/).test(event.key)) {
    values.value[index - 1] = event.key;

    if (index !== inputCounts) {
      inputCodeWrapper.value?.children[index]?.querySelector('input')?.focus();
    }

    if (isFilled()) {
      emit(FormInputCodeEvents.updateValue, values.value.join(''));
    }
  }
}
</script>

<style scoped lang="scss">
.form-input-code {
  &__input-wrapper {
    display: flex;
    margin-top: 4px;
  }

  &__input {
    width: 48px;

    &:deep(input) {
      text-align: center;
    }

    &:not(:last-child) {
      margin-right: 8px;
    }

    &:nth-child(3) {
      margin-right: 32px;
    }
  }
}
</style>
