<template>
  <DashboardEditorRowInput v-model="url" icon="link" size="26px" />
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: { url?: string };
}>();

const url = computed({
  get: () => props.modelValue.url ?? '',
  set: (val) => emit('update:model-value', { url: val }),
});
</script>

<style scoped lang="scss"></style>
