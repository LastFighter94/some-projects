<template>
  <DialogWindow
    :title="title"
    :caption="caption"
    :isShowBack="isShowBack"
    :disableClose="disableClose"
    @close="onClose"
    @back="onBack"
  >
    <!-- TITLE COUNT -->
    <template #title-right>
      <template v-if="isCreateMode === false">
        <div
          v-if="type === 'message' && countMsg >= 0"
          class="text-tertiary text-weight-bold"
        >
          <CountBadge
            :count="countMsg"
            :color="countMsg ? 'negative' : 'secondary'"
          />
        </div>
        <div
          v-if="type === 'task' && countTask >= 0"
          class="text-tertiary text-weight-bold"
        >
          <CountBadge
            :count="countTask"
            :color="countTask ? 'negative' : 'secondary'"
          />
        </div>
        <div
          v-if="type === 'message-tasks-list' && countMsgTasks >= 0"
          class="text-tertiary text-weight-bold"
        >
          <CountBadge
            :count="countMsgTasks"
            :color="countMsgTasks ? 'negative' : 'secondary'"
          />
        </div>
      </template>
    </template>

    <template v-if="type === 'task'">
      <AssignmentsKanbanCreateFromMessageForm
        v-if="isCreateMode"
        :message_id="messageId"
        @submitStart="disableClose = true"
        @submitFinish="disableClose = false"
        @back="onBack"
        @create="increaseTaskCount"
      />
    </template>

    <template v-if="type === 'message'">
      <!-- MESSAGE BODY LIST -->
      <EntriesMessageBody
        v-if="!isCreateMode"
        :id="id"
        @createMessage="onCreateMessage"
        @openMessageTasksList="onOpenMessageTasksList"
      />

      <!-- MESSAGE BODY CREATE -->
      <EntriesMessageCreate
        v-if="isCreateMode"
        :kanbanItem="kanbanItem"
        :recipient="recipient"
        :title="kanbanItem.name"
        @submitStart="disableClose = true"
        @submitFinish="disableClose = false"
        @back="onBack"
        @create="increaseMsgCount"
      />
    </template>

    <!-- MESSAGE TASKS LIST -->
    <template v-if="type === 'message-tasks-list'">
      <!-- TODO: подумать как это интегрировать внутрь модуля -->
      <AssignmentsKanbanEntriesMessageTasksBody
        :messageId="messageId"
        @createTask="(id) => onCreateTask(id)"
      />
    </template>
  </DialogWindow>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { ProjectCard } from 'src/api/models';
import { fetchMessagesCount } from 'src/api/api';

type TTypes = 'task' | 'message' | 'message-tasks-list';

const emit = defineEmits([
  'create',
  'close',
  'open',
  'openTask',
  'update:message-count',
  'update:task-count',
]);

const props = defineProps<{
  type: 'task' | 'message';
  kanbanItem: ProjectCard;
  isCreateMode?: boolean;
}>();

const type = ref<TTypes>(props.type ?? 'task');
const typeHistory = ref<Array<TTypes>>([props.type ?? 'task']);
const isCreateMode = ref(props.isCreateMode ?? false);
const recipient = ref('');
const messageId = ref();
const countMsg = ref(-1);
const countTask = ref(-1);
const countMsgTasks = ref(-1);

const disableClose = ref(false);

const id = computed<{ project_id: number }>(() => ({
  project_id: +(props?.kanbanItem?.id ?? 0),
}));

const title = computed(() => {
  if (isCreateMode.value && type.value === 'task') {
    if (messageId.value) {
      return 'Создать поручение';
    }

    return 'Создать поручение';
  }

  if (isCreateMode.value && type.value === 'message') {
    return 'Создать сообщение';
  }

  switch (type.value) {
    case 'task':
      return 'Поручения';
    case 'message':
      return 'Сообщения';
    case 'message-tasks-list':
      return 'Поручения';
    default:
      return 'Сообщения';
  }
});

const caption = computed(() => {
  if (isCreateMode.value && type.value === 'task' && messageId.value) {
    return 'для сообщения';
  }

  if (type.value === 'message-tasks-list') {
    return 'для сообщения';
  }

  return '';
});

const isShowBack = computed(() => {
  if (isCreateMode.value || type.value === 'message-tasks-list') {
    return true;
  }

  return false;
});

function onBack() {
  typeHistory.value.splice(-1);

  type.value = typeHistory.value[typeHistory.value.length - 1];
  isCreateMode.value = false;
}

function onCreateMessage(msgRecipient?: string) {
  recipient.value = msgRecipient ?? '';
  isCreateMode.value = true;
  typeHistory.value.push('message');
}

function onOpenMessageTasksList(_id: number) {
  type.value = 'message-tasks-list';
  messageId.value = _id;
  typeHistory.value.push('message-tasks-list');
}

function onCreateTask(_id = null) {
  type.value = 'task';
  messageId.value = _id;
  isCreateMode.value = true;
  typeHistory.value.push('task');
}

function increaseMsgCount() {
  countMsg.value += 1;
}

function increaseTaskCount() {
  countTask.value += 1;
}

function onClose() {
  emit('close');
}

async function loadMessagesCount() {
  try {
    const dataMessages = await fetchMessagesCount(id.value);

    countMsg.value = dataMessages.count;
  } catch (fetchError) {
    countMsg.value = 0;

    console.log(fetchError);
  }
}

onMounted(async () => {
  await loadMessagesCount();
});

watch(isCreateMode, (val) => {
  if (!val) {
    recipient.value = '';
  }
});

watch(
  () => props.type,
  (val) => {
    type.value = val;
    typeHistory.value = [val];
    isCreateMode.value = false;
  },
);
watch(countMsg, (val) => emit('update:message-count', val));
watch(countTask, (val) => emit('update:task-count', val));
</script>

<style scoped lang="scss"></style>
