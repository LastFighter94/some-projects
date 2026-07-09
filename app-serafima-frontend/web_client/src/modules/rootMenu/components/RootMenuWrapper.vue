<template>
  <div
    v-if="isVisible"
    :class="['wrapper', { open: isVisible }]"
    @click="isVisible = false"
  />
  <div :class="['bg-inverted panel border', { open: isVisible }]">
    <div class="panel-content column no-wrap full-height bg-white text-primary">
      <div class="panel-head q-px-md text-h6 flex items-center justify-between">
        <div>Меню</div>
        <div class="text-right">
          <q-btn dense flat icon="close" @click="isVisible = false"></q-btn>
        </div>
      </div>

      <!-- BODY -->
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:visible']);

const props = defineProps<{
  visible: boolean;
}>();

const isVisible = computed({
  get: () => props.visible,
  set: (v) => emit('update:visible', v),
});
</script>

<style scoped lang="scss">
.wrapper {
  position: fixed;
  top: 0;
  left: 56px;
  right: 0;
  bottom: 0;
  z-index: 6000;
  background-color: rgba(black, 0.5);
}

.panel {
  position: fixed;
  height: 100%;
  width: 0px;
  top: 0;
  left: 56px !important;
  z-index: 6000;
  transition: width 0.2s ease;
  overflow: hidden;

  &.open {
    width: 450px;
  }

  .panel-content {
    width: 450px;
  }

  .panel-head {
    min-height: 72px;
    height: 72px;
    border-bottom: 1px solid #00000011;
  }
}
</style>
