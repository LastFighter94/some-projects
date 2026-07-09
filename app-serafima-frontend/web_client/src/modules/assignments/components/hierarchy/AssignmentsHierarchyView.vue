<template>
  <div>
    <div
      v-if="isLoading"
      class="bordered-content column items-center q-pa-lg text-opacity-50"
    >
      <q-spinner color="tertiary" size="2em" />
    </div>

    <template v-if="!isLoading">
      <template v-if="isHaveParent && currentAssignment">
        <div class="font-size-14 text-tertiary text-weight-semibold q-mb-sm">
          Родительское поручение
        </div>
        <AssignmentsCardViewItemCollapsible :assignment="currentAssignment" />
      </template>
      <template v-else-if="!isHaveParent && childrenAssignments.length">
        <template v-if="!currentSubAssignment">
          <div class="font-size-14 text-tertiary text-weight-semibold q-mb-sm">
            Дочерние поручения
          </div>
          <div class="bordered-content column q-pa-md text-secondary">
            <div
              v-for="subTask in childrenAssignments"
              :key="subTask.id"
              class="row items-center"
            >
              <span :class="`status-icon status-${subTask.status}`"></span>
              <span
                class="cursor-pointer a-hover break-word"
                @click="currentSubAssignment = subTask"
              >
                <q-tooltip class="bg-navbar">
                  {{ subTask.statusText }}
                </q-tooltip>
                {{ subTask.title }}
              </span>
            </div>
          </div>
        </template>
        <div v-if="currentSubAssignment" class="">
          <div class="row items-center justify-between">
            <div
              class="font-size-14 text-tertiary text-weight-semibold q-mb-sm"
            >
              Дочернее поручение
            </div>
            <q-btn
              flat
              dense
              no-caps
              icon="undo"
              color="tertiary"
              size="12px"
              label="вернутся к списку"
              @click="currentSubAssignment = null"
            />
          </div>
          <AssignmentsCardViewItemCollapsible
            :assignment="currentSubAssignment"
          />
        </div>
      </template>
      <template v-else>
        <div
          class="bordered-content column items-center q-pa-md text-secondary text-opacity-50"
        >
          Нет связанных поручений
        </div>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { AssignmentItem } from 'src/modules/assignments/types';
import { fetchAssignment } from 'src/modules/assignments/api';
import { prepareAssignment } from 'src/modules/assignments/helpers/prepareAssignment';

const props = defineProps<{
  assignment: AssignmentItem;
  children?: AssignmentItem[];
}>();

const emit = defineEmits(['update:disableAnswer']);

const isHaveParent = computed(() => props.assignment.parentAssignmentId);
const currentAssignment = ref<AssignmentItem | null>(null);
const currentSubAssignment = ref<AssignmentItem | null>(null);
const childrenAssignments = ref<AssignmentItem[]>([]);
const isLoading = ref(false);

const loadAssignment = async (id: string | number) => {
  try {
    isLoading.value = true;
    const response = await fetchAssignment(id);
    const currentAssignmentRaw = response.assignment;
    currentAssignment.value = prepareAssignment(currentAssignmentRaw);
    childrenAssignments.value = response.children.map(prepareAssignment);
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
};

const updateDisableAnswer = () => {
  if (props.assignment.parentAssignmentId) {
    emit('update:disableAnswer', false);
  } else if (childrenAssignments.value.length) {
    const allClose = childrenAssignments.value.every(
      (assignment) => assignment.status === 'closed',
    );
    emit('update:disableAnswer', !allClose);
  } else {
    emit('update:disableAnswer', false);
  }
};

const updateAssignment = async () => {
  if (props.assignment.parentAssignmentId) {
    await loadAssignment(props.assignment.parentAssignmentId);
  } else if (props.children) {
    childrenAssignments.value = props.children;
  } else {
    await loadAssignment(props.assignment.id);
  }

  updateDisableAnswer();
};

onMounted(updateAssignment);
watch(() => props.assignment, updateAssignment);
</script>

<style scoped lang="scss">
.bordered-content {
  border: 1px dashed $tertiary;
  border-radius: 16px;
}
.text-opacity-50 {
  opacity: 0.5;
}

.status-icon {
  display: inline-block;
  content: '';
  height: 6px;
  width: 6px;
  margin-right: 8px;
  border-radius: 6px;
  background-color: rgba($tertiary, 0.2);
}

.status-in_progress {
  background-color: $warning;
}

.status-closed {
  background-color: $accent;
}
.a-hover:hover {
  color: $accent;
  text-decoration: underline;
}
</style>
