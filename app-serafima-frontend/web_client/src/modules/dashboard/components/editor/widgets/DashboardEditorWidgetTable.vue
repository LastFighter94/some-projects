<template>
  <div :class="{ 'full-width text-left': !!text }">
    <DashboardEditorRowInput
      v-model="component"
      icon="border_all"
      :text
      :options="widgetTables"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { widgetTables } from 'src/components/dashboards/tablesWidget/widgetList';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: { component?: string };
}>();

const component = computed({
  get: () => props.modelValue.component ?? '',
  set: (val) => emit('update:model-value', { component: val }),
});

const text = computed(() =>
  component.value
    ? (widgetTables?.find((item) => item.value === component.value)?.label ??
      '')
    : '',
);
</script>

<style scoped lang="scss"></style>
