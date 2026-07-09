<template>
  <RightDialogPanel :modelValue="props.modelValue" persistent width="500px">
    <AssignmentCardDialog
      :assignmentRaw="props.assignment"
      @updateItem="emit('updateItem', $event)"
      @close="emit('close')"
    />
  </RightDialogPanel>
</template>

<script setup lang="ts">
import type { AssignmentItemRaw } from 'src/modules/assignments';

const emit = defineEmits(['close', 'updateItem']);

const props = defineProps<{
  modelValue: boolean;
  assignment: AssignmentItemRaw;
}>();
</script>

<style lang="scss"></style>
