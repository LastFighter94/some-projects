<template>
  <q-btn
    color="accent"
    unelevated
    padding="10px 48px"
    size="14px"
    class="custom-btn"
    @click="emit('click')"
  >
    <span style="text-transform: none">
      <slot>{{ props.text }}</slot>
    </span>
  </q-btn>
</template>

<script setup lang="ts">
const emit = defineEmits(['click']);
const props = defineProps<{
  text?: string;
}>();
</script>

<style scoped lang="scss">
.custom-btn {
  width: 100%;
  border-radius: 8px;
}
</style>
