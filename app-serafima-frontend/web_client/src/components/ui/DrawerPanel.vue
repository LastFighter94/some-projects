<template>
  <div class="panel-wrapper">
    <div :class="['panel', panelClass, { 'panel-open': props.modelValue }]">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  direction: {
    type: String,
    default: 'right',
    validator: (value: string) => ['left', 'right'].includes(value),
  },
});

const panelClass = props.direction === 'left' ? 'panel-left' : 'panel-right';
</script>

<style scoped lang="scss">
.panel-wrapper {
  position: relative;
  overflow-x: hidden;
  width: 100%;
  height: 100%;
}

.panel {
  position: absolute;
  top: 0;
  width: 0;
  height: 100%;
  transition:
    width 0.2s,
    right 0.2s;
}

.panel-open {
  width: 100%;
}

.panel-right {
  right: 0;
}

.panel-left {
  left: 0;
}
</style>
