<template>
  <div class="task-item relative">
    <!-- HEADER -->
    <div class="task-head q-mb-sm font-size-11">
      <AssignmentsCardField label="Исполнитель:" :list="assigned" />
      <AssignmentsCardField label="Автор:" :list="created" />
      <AssignmentsCardField label="Статус:" :text="assignment.statusText" />

      <AssignmentsCardField label="Контрольный срок:">
        <span class="text-primary">
          {{ assignment.controlDateFormattedShort }}
        </span>
        <span>&nbsp;</span>
        <span v-if="assignment.countdown" class="text-primary">
          ({{ assignment.countdown }})
        </span>
        <span>&nbsp;</span>
        <span v-if="assignment.isUrgent" class="q-ml-auto">
          <span class="text-caption text-negative text-weight-semibold">
            Срочное
          </span>
        </span>
        <span
          v-else-if="
            assignment.countdown === 0 && assignment.status !== 'closed'
          "
          class="text-negative"
        >
          (истек)
        </span>
      </AssignmentsCardField>
    </div>

    <!-- BODY -->
    <div class="task-body font-size-12">
      <div class="text-primary text-weight-semibold q-mb-xs">
        {{ assignment.title }}
      </div>
      <div class="text-primary q-pr-xl">{{ assignment.content }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { AssignmentItem } from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';

const props = defineProps<{
  assignment: AssignmentItem;
}>();

const mainStore = useMainStore();

const created = computed(() => {
  const users = mainStore.getUsersByEmail(props.assignment.owners);
  return users.map((user) => ({
    label: `${user.last_name} ${user.first_name} ${user.patronymic}`,
    tooltip: `${user.work_email}`,
  }));
});

const assigned = computed(() => {
  const users = mainStore.getUsersByEmail(props.assignment.responsibles);
  return users.map((user) => ({
    label: `${user.last_name} ${user.first_name} ${user.patronymic}`,
    tooltip: `${user.work_email}`,
  }));
});

onMounted(async () => {
  try {
    await mainStore.loadResponsibleUsers();
  } catch (error) {
    console.error(error);
  }
});
</script>

<style scoped lang="scss"></style>
