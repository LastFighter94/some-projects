<template>
  <q-tooltip
    anchor="center right"
    self="center left"
    class="bg-tooltip text-white"
    style="font-size: 13px"
    >{{ label }}</q-tooltip
  >
</template>

<script setup lang="ts">
defineProps<{
  label: string;
}>();
</script>

<style scoped lang="scss"></style>
