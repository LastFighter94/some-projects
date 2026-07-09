<template>
  <!-- LIST -->
  <div class="q-my-md">
    <EntriesCreateButton text="+ Новое поручение" @click="emit('createTask')" />
  </div>

  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" no-main :error />

  <div v-if="!isLoading && !error" class="full-width grow">
    <template v-if="tasks.length">
      <q-scroll-area
        style="margin-right: -16px"
        class="q-pr-md full-height relative-position"
      >
        <EntriesTaskList :tasks="tasks" />
      </q-scroll-area>
    </template>
    <template v-else>
      <NoneEntries>Новых поручений нет</NoneEntries>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { fetchAssignments } from 'src/api/pneumatic/api';
import { Assignment } from 'src/api/pneumatic/models';
import { useMainStore } from 'src/stores/mainStore';

const emit = defineEmits(['createTask', 'countUpdate']);

const props = defineProps<{
  id: { project_id: number } | { gant_operation_id: number };
}>();

const mainStore = useMainStore();

const isLoading = ref(true);
const error = ref<unknown | null>(null);
const tasks = ref<Assignment[]>([]);

async function loadTasks() {
  try {
    isLoading.value = true;
    const response = await fetchAssignments(props.id);
    tasks.value = (response.assignments ?? [])?.map((item) => item.assignment);
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
}
async function loadUsers() {
  try {
    await mainStore.loadResponsibleUsers();
  } catch (fetchError) {
    console.error(fetchError);
  }
}

onMounted(async () => {
  await loadUsers();
  await loadTasks();
});

watch(tasks, (val) => {
  if (val?.length) {
    emit('countUpdate', val.length);
  }
});
</script>

<style scoped lang="scss"></style>
