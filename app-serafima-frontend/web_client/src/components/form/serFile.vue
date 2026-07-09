<template>
  <q-file
    outlined
    v-model="file"
    name="file"
    label="Файл"
    color="accent"
    :rules
  >
    <template v-slot:prepend>
      <q-icon name="attach_file" />
    </template>
    <template v-slot:append v-if="!isEmpty">
      <q-icon
        name="close"
        color="tertiary"
        class="cursor-pointer"
        size="18px"
        @click.stop.prevent="file = Array.isArray(file) ? [] : null"
      />
    </template>
  </q-file>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: File | File[] | null;
  required?: boolean | string;
  rules?: Array<(val: string) => true | string>;
}>();

const file = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val),
});

const isEmpty = computed(
  () => !file.value || (Array.isArray(file.value) && file.value?.length === 0),
);

const textRequired = computed(() =>
  typeof props.required === 'string'
    ? props.required
    : 'Обязательно для заполнения',
);

const rules = computed(() => {
  const result = props.rules ?? [];
  if (props.required) {
    result.push((val) => !!val || textRequired.value);
  }
  return result;
});
</script>

<style scoped lang="scss"></style>
