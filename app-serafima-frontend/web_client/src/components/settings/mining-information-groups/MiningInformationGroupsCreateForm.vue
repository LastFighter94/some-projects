<template>
  <div class="q-gutter-md">
    <q-input
      :model-value="modelValue.title"
      label="Название"
      outlined
      @update:model-value="(value) => handleInput('title', value)"
    />
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:modelValue']);
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      title: '',
    }),
  },
});

const handleInput = (key: 'title', value: string | number | null) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  });
};
</script>
