<template>
  <template v-if="assignments.length">
    <q-scroll-area
      style="margin-right: -16px"
      class="q-pr-md full-height relative-position bottom-separator"
    >
      <AssignmentsCardView
        v-for="task in props.assignments"
        :key="task.id"
        class="assignments-card-view q-my-sm"
        :assignment="task"
        preview
      />
    </q-scroll-area>
  </template>
  <template v-else>
    <NoneEntries>Новых поручений нет</NoneEntries>
  </template>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

import { AssignmentItem } from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';

const props = defineProps<{
  assignments: AssignmentItem[];
}>();

const mainStore = useMainStore();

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
</style>
