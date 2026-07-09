<template>
  <q-input
    ref="inputRef"
    v-model="value"
    standout="bg-inverted text-primary"
    class="ser-form-input"
    input-class="ser-form-input-class"
    bg-color="form-input"
    label-color="tertiary"
    type="textarea"
    hide-bottom-space
    :input-style="textInputColor"
    :rules="rules"
  />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: string;
  required?: boolean | string;
  rules?: Array<(val: string) => true | string>;
}>();

// eslint-disable-next-line
const inputRef = ref<any>();

const value = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val),
});

const textRequired = computed(() =>
  typeof props.required === 'string'
    ? props.required
    : 'Обязательно для заполнения',
);

const textInputColor = computed(() => {
  const primary = '#151b21';
  const tertiary = '#6c869e';

  return `color: ${props.modelValue ? primary : tertiary};
        resize: none;
        max-width: 100%;
        white-space: normal;
        overflow-wrap: break-word;
        word-wrap: break-word;
        word-break: break-all;
        `;
});

const rules = computed(() => {
  const result = props.rules ?? [];
  if (props.required) {
    result.push((val) => (val && val.length > 0) || textRequired.value);
  }
  return result;
});

const resetValidation = () => {
  inputRef.value?.resetValidation();
};

defineExpose({
  resetValidation,
});
</script>

<style scoped lang="scss"></style>

<style lang="scss">
.ser-form-input {
  border-radius: 8px;
  overflow: hidden;
  width: 100%;

  .q-field__control:before {
    background-color: transparent !important;
    background: transparent !important;
    opacity: 0 !important;
  }

  .q-field__native:hover,
  .q-field__control:hover,
  .q-field__inner:hover {
    background-color: inherit;
    border-color: inherit;
    box-shadow: none !important;
  }

  .q-input__inner {
    border-radius: 8px !important;
    overflow: hidden !important;
  }

  .q-placeholder {
    color: $tertiary;
  }

  .q-icon {
    color: $tertiary;
  }
}

.ser-form-input.q-field--standout.q-field--highlighted .q-field__control {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: none !important;
}

.ser-form-input-class {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: none !important;
  max-width: 100%;
  overflow-wrap: break-word;
  white-space: normal;
  overflow-wrap: break-word;
  word-wrap: break-word;
  word-break: break-all;
}
</style>
