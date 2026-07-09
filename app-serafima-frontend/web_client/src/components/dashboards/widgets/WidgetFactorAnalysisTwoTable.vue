<template>
  <DashboardBox :title="props.title" style="position: relative">
    <ChartFactorAnalysisTwoTableMain />
  </DashboardBox>
</template>
<script setup lang="ts">
const props = defineProps<{
  title: string;
}>();
</script>
