<template>
  <div class="task-item">
    <!-- HEADER -->
    <div class="task-head q-mb-md">
      <div class="row items-center q-mb-xs">
        <div
          class="title-icon"
          :class="assignment.isUrgent ? 'new-icon' : 'old-icon'"
        ></div>
        <div class="text-secondary font-weight-500">
          {{ assignment.controlDateFormattedFull }}
        </div>
        <div v-if="assignment.isUrgent" class="q-ml-auto">
          <span class="text-caption text-negative text-weight-semibold">
            Срочное
          </span>
        </div>
      </div>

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
    <div class="task-body q-mb-sm">
      <div class="text-primary text-weight-semibold q-mb-sm">
        {{ assignment.title }}
      </div>
      <div class="text-primary">{{ assignment.content }}</div>

      <div v-if="assignment.assignmentFiles?.length" class="q-mt-md">
        <div
          v-for="file in assignment.assignmentFiles"
          :key="file.id + file.fileUrl"
          class="q-mb-xs full-width overflow-hidden"
        >
          <q-btn
            flat
            dense
            color="tertiary"
            icon="attach_file"
            :label="file.label"
            no-caps
            no-wrap
            size="13px"
            target="_blank"
            :href="file.fileUrl"
          />
        </div>
      </div>
    </div>

    <!-- ANSWER -->
    <div v-if="props.showAnswer" class="task-answer q-mt-md">
      <div class="q-my-md" v-if="assignment.commentary">
        <div class="text-tertiary q-mb-sm">Ответ исполнителя:</div>
        <span class="text-primary">{{ assignment.commentary }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { AssignmentItem } from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';

const props = defineProps<{
  assignment: AssignmentItem;
  showAnswer?: boolean;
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

<style scoped lang="scss">
.task-item {
  .task-answer {
    border-top: 1px solid $stroke;
  }

  .task-head {
    font-size: 13px;
  }

  .task-body {
    word-break: break-word;
  }

  .title-icon {
    display: inline-block;
    content: '';
    height: 6px;
    width: 6px;
    margin-right: 8px;
    border-radius: 6px;
  }

  .new-icon {
    background-color: $attention;
  }

  .old-icon {
    background-color: rgba($tertiary, 0.2);
  }
}
</style>
