<template>
  <!-- <div v-if="newElement.length" class="text-weight-semibold">Новые</div> -->
  <MessageListItem
    v-for="(item, idx) in props.messages"
    :key="idx"
    :message="item"
    :hideActions="hideActions"
    :hideTitle="hideTitle"
    @answer="(recipient: string) => emit('answer', recipient)"
    @assignment="emit('assignment', item.id)"
    @openMessageTasksList="emit('openMessageTasksList', item.id)"
  >
  </MessageListItem>
</template>

<script setup lang="ts">
// import { computed } from 'vue';
// import { Task } from 'src/api/models';
// import { formatDateString } from 'src/common/formatDate';
import { Message } from 'src/api/messages/models';

const emit = defineEmits(['answer', 'assignment', 'openMessageTasksList']);

const props = defineProps<{
  messages: Message[];
  hideActions?: boolean;
  hideTitle?: boolean;
}>();

// const newElement = computed(() => props.messages.filter((el) => el?.is_active));
</script>
