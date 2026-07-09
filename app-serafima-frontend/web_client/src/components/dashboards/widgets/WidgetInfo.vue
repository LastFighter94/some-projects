<template>
  <DashboardBox :title="title ?? `Пустой элемент`">
    <div
      class="bg-grey-1 bordered full-width text-tertiary flex-center"
      style="height: 400px"
    >
      <div
        class="text-h3 text-weight-medium flex flex-center full-height text-secondary text-center"
      >
        {{ text }}
      </div>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  text: string;
}>();
</script>

<style lang="scss"></style>
