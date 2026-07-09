<template>
  <!-- <div v-if="newTasks.length" class="text-weight-semibold">Новые</div> -->
  <TaskListItem
    v-for="task in tasks"
    :key="task.title"
    :newest="false"
    :item="task"
    :date="formatDateString(task.control_date, 'DD MMMM YYYY')"
    @click="emit('answer', task)"
  />
</template>

<script setup lang="ts">
import { Assignment } from 'src/api/pneumatic/models';
import { formatDateString } from 'src/common/formatDate';

const emit = defineEmits(['answer']);

defineProps<{
  tasks: Assignment[];
}>();

// const newTasks = computed(() => props.tasks.filter((task) => task.is_active));
</script>
