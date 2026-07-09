<template>
  <DashboardBox :title="props.title" style="position: relative">
    <ClusterInfoTablesMain
      :table-number="3"
      :status="'с отставанием'"
      :affectIs="true"
    />
  </DashboardBox>
</template>
<script setup lang="ts">
const props = defineProps<{
  title: string;
}>();
</script>
