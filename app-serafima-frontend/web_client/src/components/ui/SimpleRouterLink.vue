<template>
  <router-link v-if="props.to" :to="props.to" class="no-style">
    <slot></slot>
  </router-link>
  <div v-else class="no-style" @click="$emit('click')">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  to?: string;
}>();
</script>

<style scoped lang="scss">
.no-style {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}
</style>
