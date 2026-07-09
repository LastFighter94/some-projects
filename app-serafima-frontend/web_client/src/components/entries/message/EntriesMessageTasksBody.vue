<template>
  <!-- LIST -->
  <div class="q-my-md q-mx-sm">
    <EntriesCreateButton
      text="+ Новое поручение"
      @click="emit('createTask', messageId)"
    />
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
import { ref, onMounted } from 'vue';
import { fetchAssignments } from 'src/api/pneumatic/api';
import { Assignment } from 'src/api/pneumatic/models';
import { useMainStore } from 'src/stores/mainStore';

const props = defineProps<{
  messageId: number;
}>();

const emit = defineEmits(['createTask', 'countUpdate']);

const mainStore = useMainStore();

const isLoading = ref(true);
const error = ref<unknown | null>(null);
const tasks = ref<Assignment[]>([]);

async function loadTasks() {
  try {
    isLoading.value = true;

    const response = await fetchAssignments({ message_id: props.messageId });

    tasks.value = (response.assignments ?? [])
      ?.map((item) => item.assignment)
      ?.sort((a, b) => (b.control_date < a.control_date ? 1 : -1));
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
}
async function loadUsers() {
  try {
    await mainStore.loadResponsibleUsers();
  } catch (e) {
    console.error(e);
  }
}

onMounted(async () => {
  await loadUsers();
  await loadTasks();
});
</script>

<style scoped lang="scss"></style>
