<template>
  <q-dialog
    :modelValue="modelValue"
    position="right"
    full-height
    maximized
    @update:model-value="updateModel"
  >
    <div class="bg-inverted panel" :style="completeStyle">
      <slot></slot>
    </div>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value', 'close', 'open']);

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    style?: string;
    width?: string;
  }>(),
  {
    style: '',
    width: '350px',
  },
);

const completeStyle = computed(() => `${props.style}; width: ${props.width};`);

function updateModel(value: boolean) {
  if (!value) {
    emit('close');
  } else {
    emit('open');
  }
  emit('update:model-value', value);
}
</script>

<style scoped lang="scss">
.panel {
  height: 100%;
  width: 350px;
}
</style>
