<template>
  <!-- BODY -->
  <div class="full-height">
    <!-- LOADING -->
    <GridLoader v-if="isLoading" />
    <ErrorData v-else-if="!isLoading && error" :error="error" />

    <!-- CONTENT -->
    <template v-else>
      <div>
        <!-- <div class="text-h5">Поручения</div> -->
        <UserAssignmentsTable
          :dataRaw
          @select="(row) => (currentAssignment = row)"
        />
      </div>
    </template>

    <UserAssignmentsSideBar
      v-if="rawAssignments"
      :model-value="!!currentAssignment"
      :assignment="rawAssignments"
      @close="currentAssignment = null"
      @updateItem="updateItem"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { fetchUserAssignments } from 'src/api/user/api';
import { UserAssignment } from 'src/api/user/models';
import { AssignmentItemRaw } from 'src/modules/assignments';

const props = defineProps<{
  email: string;
  isAllAssignmentsAllowed: boolean;
}>();

const isLoading = ref(true);
const error = ref<null | unknown>(null);
const dataRaw = ref<Array<UserAssignment>>([]);
const currentAssignment = ref<UserAssignment | null>(null);
const rawAssignments = computed(() =>
  currentAssignment.value
    ? (currentAssignment.value as unknown as AssignmentItemRaw)
    : null,
);

async function fetchData() {
  isLoading.value = true;
  try {
    const response = await fetchUserAssignments(
      props.isAllAssignmentsAllowed ? 'all' : props.email.toLowerCase(),
    );

    dataRaw.value = response.assignments.map((item) => item.assignment);
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
}

function updateItem(item: UserAssignment) {
  dataRaw.value = dataRaw.value.map((row) => (row.id === item.id ? item : row));
  if (item.id === currentAssignment.value?.id) {
    currentAssignment.value = item;
  } else {
    fetchData();
  }
}

onMounted(async () => {
  await fetchData();
});
</script>

<style scoped lang="scss"></style>
