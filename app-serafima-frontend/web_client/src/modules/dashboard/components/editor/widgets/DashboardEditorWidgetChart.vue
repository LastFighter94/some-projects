<template>
  <div :class="{ 'full-width text-left': !!text }">
    <DashboardEditorRowInput
      v-model="component"
      icon="equalizer"
      :text
      :options="widgetCharts"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { widgetCharts } from 'src/components/dashboards/charts/widgetList';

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
    ? (widgetCharts?.find((item) => item.value === component.value)?.label ??
      '')
    : '',
);
</script>

<style scoped lang="scss"></style>
