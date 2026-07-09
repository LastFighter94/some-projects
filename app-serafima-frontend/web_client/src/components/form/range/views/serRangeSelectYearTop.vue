<template>
  <div class="header flex flex-center">
    <div class="q-px-sm relative">
      <q-btn
        dense
        flat
        color="tertiary"
        icon="keyboard_arrow_left"
        size="11px"
        @click="prevYear"
      />
      <q-btn
        class="q-mx-sm"
        style="min-width: 50px"
        dense
        flat
        color="secondary"
        :label="modelValue"
        @click="emit('selectYear')"
      />
      <q-btn
        dense
        flat
        color="tertiary"
        icon="keyboard_arrow_right"
        size="11px"
        @click="nextYear"
      />
      <transition name="fade">
        <div v-if="showMode" class="header-disabled" />
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:modelValue', 'selectYear']);

const props = defineProps<{
  modelValue: number;
  showMode?: boolean;
}>();

function nextYear() {
  emit('update:modelValue', props.modelValue + 1);
}

function prevYear() {
  emit('update:modelValue', props.modelValue - 1);
}
</script>

<style scoped lang="scss">
.header-disabled {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  background-color: white;
  opacity: 0.5;
  cursor: default;
}
</style>
