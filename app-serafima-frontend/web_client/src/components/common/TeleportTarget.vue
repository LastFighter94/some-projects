<template>
  <teleport v-if="canTeleport" :to="to">
    <slot></slot>
  </teleport>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const props = defineProps<{
  to: '#header-actions' | '#page-header' | '#header-center' | string;
}>();
const canTeleport = ref(false);

onMounted(() => {
  const target = document.querySelector(props.to);
  if (target) {
    canTeleport.value = true;
  } else {
    console.warn('телепорт: не доступен таргет', props.to);
  }
});
</script>

<style scoped lang="scss"></style>
