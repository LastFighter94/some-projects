<template>
  <div v-if="message" class="task-item q-py-md">
    <!-- HEADER -->
    <div class="q-mb-sm column">
      <div v-for="recipient in message.recipient" :key="recipient">
        <div :class="[newest ? 'new-icon' : 'old-icon']"></div>
        {{ recipient }}
      </div>
      <div class="text-tertiary">{{ createdAt }}</div>
    </div>
    <!-- BODY -->
    <div class="task-body q-mb-sm">
      <div v-if="!hideTitle" class="text-primary text-weight-semibold">
        {{ message.title }}
      </div>
      <div class="text-primary">{{ message.message }}</div>
      <div v-if="message.file_name" class="text-tertiary q-my-xs">
        <q-btn
          :href="fileUrl"
          flat
          dense
          no-caps
          target="_blank"
          color="tertiary"
        >
          <q-icon name="attach_file" color="tertiary" size="16px" />
          {{ message.file_name }}
        </q-btn>
      </div>
    </div>
    <!-- ACTION BUTTONS -->
    <div v-if="!hideActions" class="flex justify-between items-start">
      <q-btn
        dense
        no-caps
        flat
        class="q-px-xs"
        color="accent"
        label="Ответить"
        @click="emit('answer', message.created_by)"
      >
      </q-btn>
      <div class="column items-end">
        <q-btn
          dense
          no-caps
          flat
          class="q-px-xs"
          color="secondary"
          @click="emit('openMessageTasksList')"
        >
          <q-icon
            name="error_outline"
            class="q-mr-xs"
            color="tertiary"
            size="20px"
          />
          <span class="q-mr-xs">Поручения</span>
          <CountBadge v-if="assignmentsCount" :count="assignmentsCount" />
          <span v-else class="q-mx-xs"> 0 </span>
        </q-btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Message } from 'src/api/messages/models';
import { formatDateString } from 'src/common/formatDate';

const emit = defineEmits([
  'answer',
  'open',
  'assignment',
  'openMessageTasksList',
]);

const props = defineProps<{
  message: Message;
  newest?: boolean;
  hideActions?: boolean;
  hideTitle?: boolean;
}>();

const createdAt = computed(() => formatDateString(props.message.created_at));

const assignmentsCount = computed(() => props.message.assignments_count ?? 0);

const fileUrl = computed(
  () => `${window.location.origin}/api${props.message.file_path}`,
);
</script>

<style scoped lang="scss">
.task-item {
  &:not(:last-child) {
    border-bottom: 1px solid $stroke;
  }

  .new-icon {
    display: inline-block;
    content: '';
    height: 6px;
    width: 6px;
    margin-right: 8px;
    border-radius: 6px;
    background-color: $attention;
  }

  .old-icon {
    display: inline-block;
    content: '';
    height: 6px;
    width: 6px;
    margin-right: 8px;
    border-radius: 6px;
    background-color: rgba($tertiary, 0.2);
  }
}
</style>
