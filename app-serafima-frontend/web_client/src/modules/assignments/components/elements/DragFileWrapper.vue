<template>
  <div
    @dragover.prevent="dragFile = true"
    @dragleave="onDragLeave"
    class="drop-zone-container"
  >
    <slot></slot>

    <div v-if="dragFile" class="drop-zone-wrapper">
      <div class="drop-zone" @drop.prevent="onDrop">
        <p class="text-weight-semibold text-tertiary">Перетащите файлы сюда</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['drop']);

const dragFile = ref(false);

const onDrop = (event: DragEvent) => {
  if (!event?.dataTransfer) {
    return;
  }
  const droppedFiles = Array.from(event.dataTransfer.files);
  if (droppedFiles.length > 0) {
    emit('drop', droppedFiles);
  }

  dragFile.value = false;
};

const onDragLeave = (event: DragEvent) => {
  if (
    !event.relatedTarget ||
    !(event.currentTarget instanceof HTMLElement) ||
    !event?.currentTarget?.contains(event.relatedTarget as Node)
  ) {
    dragFile.value = false;
  }
};
</script>

<style scoped lang="scss">
.drop-zone-container {
  position: relative;
}
.drop-zone-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  margin: 0 !important;

  z-index: 1;

  .drop-zone {
    width: 100%;
    height: 100%;

    background-color: $bg;

    border: 2px dotted #ccc;
    border-radius: 8px;

    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
