<template>
  <div class="q-gutter-md">
    <q-input
      :model-value="modelValue.name"
      label="Название"
      outlined
      @update:model-value="(value) => handleInput('name', value)"
    />
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:modelValue']);
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      name: '',
    }),
  },
});

const handleInput = (name: 'name', value: string | number | null) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [name]: value,
  });
};
</script>
