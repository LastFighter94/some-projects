<template>
  <q-page class="full-height">
    <CheckpointMain :checklistId v-if="checklistId" />
    <ChecklistsMain v-else />
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const checklistId = computed(() => {
  const idParam = route.params.id as string;

  const idNumber = Number(idParam);

  if (idParam && Number.isNaN(idNumber)) {
    console.error('Параметр ID не является допустимым числом');
    return null;
  }

  return idNumber;
});
</script>

<style scoped lang="scss"></style>
