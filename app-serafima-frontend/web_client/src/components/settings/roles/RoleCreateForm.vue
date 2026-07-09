<template>
  <div class="q-gutter-md">
    <q-input
      :model-value="modelValue.name"
      label="Название"
      outlined
      @update:model-value="(value) => handleInput('name', value)"
    />
    <q-input
      :model-value="modelValue.description"
      label="Описание"
      type="textarea"
      outlined
      input-style="resize: none;"
      @update:model-value="(value) => handleInput('description', value)"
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
      description: '',
    }),
  },
});

const handleInput = (
  name: 'name' | 'description',
  value: string | number | null,
) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [name]: value,
  });
};
</script>
