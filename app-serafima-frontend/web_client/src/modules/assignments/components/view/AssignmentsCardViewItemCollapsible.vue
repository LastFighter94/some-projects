<template>
  <div class="bordered-content relative break-word">
    <template v-if="!isShowParent">
      <AssignmentsCardViewItemShort :assignment="props.assignment" />
      <div class="task-buttons column q-gutter-y-md">
        <q-btn
          dense
          flat
          color="tertiary"
          size="small"
          icon="launch"
          @click="onOpenAssignment"
        >
          <q-tooltip anchor="bottom left" class="bg-tooltip text-white"
            >Открыть поручение в новом окне</q-tooltip
          >
        </q-btn>
        <q-btn
          dense
          flat
          color="tertiary"
          size="small"
          icon="unfold_more"
          @click="isShowParent = true"
        >
          <q-tooltip anchor="bottom left" class="bg-tooltip text-white"
            >Просмотр поручения</q-tooltip
          >
        </q-btn>
      </div>
    </template>
    <template v-else-if="isShowParent">
      <AssignmentsCardViewItem :assignment="props.assignment" />
      <div class="row">
        <q-btn
          flat
          no-caps
          dense
          color="tertiary"
          size="md"
          class="col-12 button-collapse"
          icon="unfold_less"
          @click="isShowParent = false"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AssignmentItem } from '../../types';
import { useAssignmentsStore } from '../../store/assignmentsStore';

const assignmentsStore = useAssignmentsStore();

const props = defineProps<{
  assignment: AssignmentItem;
}>();

const isShowParent = ref(false);

const onOpenAssignment = () => {
  assignmentsStore.openWindow('item', props.assignment);
};
</script>

<style scoped lang="scss">
.bordered-content {
  padding: 8px 16px;
  border: 1px dashed $tertiary;
  border-radius: 16px;
}
.button-collapse {
  border-radius: 8px;
}
.task-buttons {
  position: absolute;
  bottom: 8px;
  right: 8px;
  z-index: 1;
}
</style>
