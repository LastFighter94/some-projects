<template>
  <DashboardBox :title="props.title" style="position: relative">
    <ClusterInfoTablesMain
      :table-number="2"
      :status="'строится'"
      :affectIs="true"
    />
  </DashboardBox>
</template>
<script setup lang="ts">
const props = defineProps<{
  title: string;
}>();
</script>
