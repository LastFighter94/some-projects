<template>
  <template v-if="assignments.length">
    <q-scroll-area
      style="margin-right: -16px"
      class="q-pr-md scroll-area relative-position bottom-separator"
    >
      <AssignmentsCardView
        v-for="task in showedAssignments"
        :key="task.id"
        class="assignments-card-view q-my-md"
        :assignment="task"
        preview
      >
        <template v-slot:after>
          <div class="flex justify-end q-mb-md">
            <q-btn
              color="tertiary"
              flat
              no-caps
              label="Открыть"
              @click="emit('showAssignment', task)"
            />
          </div>
        </template>
      </AssignmentsCardView>

      <q-btn
        v-if="!isShowClosed && closedAssignments.length"
        flat
        no-caps
        dense
        color="tertiary"
        size="md"
        label="Показать закрытые"
        class="full-width"
        icon="unfold_more"
        @click="isShowClosed = true"
      />
      <template v-else-if="isShowClosed">
        <AssignmentsCardView
          v-for="task in closedAssignments"
          :key="task.id"
          class="assignments-card-view q-my-md"
          :assignment="task"
          preview
        >
          <template v-slot:after>
            <div class="flex justify-end q-mb-md">
              <q-btn
                color="tertiary"
                flat
                no-caps
                label="Открыть"
                @click="emit('showAssignment', task)"
              />
            </div>
          </template>
        </AssignmentsCardView>
      </template>
    </q-scroll-area>
  </template>
  <template v-else>
    <NoneEntries>Новых поручений нет</NoneEntries>
  </template>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import { AssignmentItem } from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';

const emit = defineEmits(['showAssignment']);

const props = defineProps<{
  assignments: AssignmentItem[];
}>();

const isShowClosed = ref(false);
const mainStore = useMainStore();

const showedAssignments = computed(() => {
  const onlyParentAssignment = props.assignments
    .filter((item) => item.parentAssignmentId === null)
    .filter((item) => !item.isClosed);
  const sortedAssignments = onlyParentAssignment?.sort((a, b) =>
    a.controlDate > b.controlDate ? 1 : -1,
  );
  return sortedAssignments;
});

const closedAssignments = computed(() => {
  const onlyParentAssignment = props.assignments
    .filter((item) => item.parentAssignmentId === null)
    .filter((item) => item.isClosed);
  const sortedAssignments = onlyParentAssignment?.sort((a, b) =>
    a.controlDate > b.controlDate ? 1 : -1,
  );
  return sortedAssignments;
});

onMounted(async () => {
  try {
    await mainStore.loadResponsibleUsers();
  } catch (fetchError) {
    console.error(fetchError);
  }
});
</script>

<style scoped lang="scss">
.bottom-separator {
  .assignments-card-view {
    border-bottom: 1px solid $stroke;

    &:last-child {
      border-bottom: none;
    }
  }
}

.scroll-area {
  height: calc(100% - 78px);
}
</style>
