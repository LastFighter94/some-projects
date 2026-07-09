<template>
  <q-page class="full-height">
    <KanbanGanttMain :projectCode :mvzCode />
  </q-page>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
const projectCode = route.params.projectCode as string;
const mvzCode = route.params.mvzCode as string;
</script>

<style scoped lang="scss"></style>
