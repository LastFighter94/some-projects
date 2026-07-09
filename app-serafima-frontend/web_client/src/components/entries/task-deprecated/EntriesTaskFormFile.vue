<template>
  <q-file
    ref="refFileInput"
    v-model="file"
    name="file"
    :label="file?.length ? `Файлы` : `Добавить файлы`"
    color="accent"
    outlined
    multiple
    use-chips
    append
  >
    <template v-if="!file || !file.length" v-slot:prepend>
      <q-icon name="attach_file" />
    </template>
  </q-file>

  <div v-if="drop" class="drop-zone-wrapper">
    <div class="drop-zone" @drop.prevent="onDrop">
      <p class="text-weight-semibold text-tertiary">Перетащите файлы сюда</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const emit = defineEmits(['update:model-value', 'update:drop']);

const props = defineProps<{
  modelValue: File[] | null;
  drop: boolean;
}>();

const refFileInput = ref();

const file = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val),
});

const onDrop = (event: DragEvent) => {
  if (!event?.dataTransfer) {
    return;
  }
  const droppedFiles = Array.from(event.dataTransfer.files);
  refFileInput.value.addFiles(droppedFiles);

  emit('update:drop', false);
};
</script>

<style scoped lang="scss">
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
