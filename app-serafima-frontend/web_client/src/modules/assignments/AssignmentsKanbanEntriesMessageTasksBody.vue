<template>
  <!-- LIST -->
  <div class="q-my-md q-mx-sm">
    <q-btn
      color="accent"
      unelevated
      no-caps
      class="custom-btn"
      label="+ Новое поручение"
      @click="emit('createTask', messageId)"
    />
  </div>

  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" no-main :error />

  <div v-if="!isLoading && !error" class="full-width grow">
    <template v-if="tasks.length">
      <AssignmentsList :assignments="tasks" />
    </template>
    <template v-else>
      <NoneEntries>Новых поручений нет</NoneEntries>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchAssignments } from 'src/modules/assignments/api';
import { AssignmentItem } from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';
import { prepareAssignment } from 'src/modules/assignments/helpers/prepareAssignment';

const props = defineProps<{
  messageId: number;
}>();

const emit = defineEmits(['createTask', 'countUpdate']);

const mainStore = useMainStore();

const isLoading = ref(true);
const error = ref<unknown | null>(null);
const tasks = ref<AssignmentItem[]>([]);

async function loadTasks() {
  try {
    isLoading.value = true;

    const response = await fetchAssignments({ message_id: props.messageId });

    tasks.value = (response.assignments ?? [])
      ?.map((item) => item.assignment)
      ?.map(prepareAssignment)
      ?.sort((a, b) => (b.controlDate < a.controlDate ? 1 : -1));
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

<style scoped lang="scss">
.custom-btn {
  width: 100%;
  border-radius: 8px;
  font-size: 14px;
  padding: 10px 16px;
}
</style>
