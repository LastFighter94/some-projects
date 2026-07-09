<template>
  <q-input
    v-model="value"
    standout="bg-inverted text-primary"
    class="ser-form-input"
    input-class="ser-form-input-class"
    bg-color="form-input"
    label-color="tertiary"
    hide-bottom-space
    :input-style="textInputColor"
    :rules="rules"
    :disable="disabled"
  >
    <template #prepend><slot name="prepend"></slot></template>
    <slot></slot>
    <template #append><slot name="append"></slot></template>
  </q-input>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = withDefaults(
  defineProps<{
    modelValue: string;
    required?: boolean | string;
    disabled?: boolean;
    rules?: Array<(val: string) => true | string>;
  }>(),
  {
    disabled: false, // Set the default value for disabled to false
  },
);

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
  return `color: ${props.modelValue ? primary : tertiary}; `;
});

const rules = computed(() => {
  const result = props.rules ?? [];
  if (props.required) {
    result.push((val) => (val && val.length > 0) || textRequired.value);
  }
  return result;
});
</script>

<style scoped lang="scss"></style>

<style lang="scss">
.ser-form-input {
  border-radius: 8px;
  overflow: hidden;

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
}
</style>
