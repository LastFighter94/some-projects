<template>
  <div class="full-width column full-min-height no-wrap">
    <slot name="before"></slot>
    <AssignmentsHierarchyView
      v-if="!preview"
      :assignment="assignment"
      :children
      class="q-mb-xl"
      @update:disableAnswer="disableAnswer = $event"
    />

    <AssignmentsCardViewItem
      :assignment="assignment"
      :show-answer="props.assignment.isClosed && !props.preview"
    />

    <template v-if="!preview">
      <template v-if="props.assignment.status == `in_progress`">
        <div v-if="isPossibleCreateChildAssignment" class="q-mt-md q-py-md">
          <ser-submit-button
            color="secondary"
            label="+ Дочернее поручение"
            @click="emit('createChildAssignment', props.assignment)"
          />
        </div>

        <q-space class="q-mt-auto"></q-space>

        <div v-if="disableAnswer === null">
          <div class="info-message">
            <q-spinner size="sm" class="q-mr-lg" />
            Проверка дочерних поручений
          </div>
        </div>
        <div v-else-if="disableAnswer">
          <div class="info-message">
            <q-icon name="warning_amber" size="md" class="q-pr-lg" />
            Невозможно закрыть поручение, так как есть незавершенные дочерние
            поручения.
          </div>
        </div>
        <AssignmentsCardViewAnswerForm
          v-else-if="!disableAnswer"
          :is-submitting="isSubmitting"
          @submit="finishAssignment"
        />
      </template>
    </template>
    <slot name="after"></slot>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { useStore } from 'src/stores/useStore';
import {
  AssignmentAnswerFormBody,
  AssignmentItem,
} from 'src/modules/assignments/types';
import {
  startCamundaAssignment,
  finishCamundaAssignment,
} from 'src/modules/assignments/api';

const emit = defineEmits(['close', 'updateItem', 'createChildAssignment']);

const props = defineProps<{
  assignment: AssignmentItem;
  preview?: boolean;
  showCreateChildren?: boolean;
  children?: AssignmentItem[];
}>();

const { notifyError } = useNotify();

const { userStore } = useStore();

const isSubmitting = ref(false);
const disableAnswer = ref<boolean | null>(null);

const isPossibleCreateChildAssignment = computed(() => {
  if (!props.showCreateChildren) {
    return false;
  }
  if (props.assignment.parentAssignmentId) {
    return false;
  }
  if (props.assignment.status !== 'in_progress') {
    return false;
  }
  if (props.assignment.isExpired) {
    return false;
  }
  const currentUserEmail = userStore.user?.work_email ?? 'unknown';
  if (!props.assignment.responsibles.includes(currentUserEmail)) {
    return false;
  }

  return true;
});

const finishAssignment = async (answerForm: AssignmentAnswerFormBody) => {
  try {
    isSubmitting.value = true;
    const formData = new FormData();
    answerForm.files?.forEach((file) =>
      formData.append('files', file, file.name),
    );
    formData.append('commentary', answerForm.commentary);

    const response = await finishCamundaAssignment(
      props.assignment.id,
      formData,
    );
    emit('updateItem', response);
    emit('close');
  } catch (err) {
    console.warn(err);
    notifyError(err, 'При создании поручения возникла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const setCamundaAssignmentInProgress = async () => {
  try {
    isSubmitting.value = true;
    const response = await startCamundaAssignment(props.assignment.id);
    emit('updateItem', response);
  } catch (e) {
    console.log(e);
  } finally {
    isSubmitting.value = false;
  }
};

watch(
  () => props.assignment.id,
  async () => {
    if (
      (!props.preview && props.assignment.status === 'opened') ||
      props.assignment.status === 'started'
    ) {
      await setCamundaAssignmentInProgress();
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
.info-message {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 16px 0;
  padding: 16px 32px;
  background-color: #f5f5f5;
  color: rgba($tertiary, 0.7);
  font-weight: 500;
  border-radius: 8px;
}
</style>
