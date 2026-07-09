<template>
  <DialogWindow
    :title="title"
    :isShowBack="isCreateMode"
    :disableClose="disableClose"
    @close="onClose"
    @back="isCreateMode = false"
  >
    <!-- ACTION BUTTON -->
    <div v-if="!isCreateMode" class="q-my-md q-px-sm full-width">
      <ToggleSwitcher
        v-model="type"
        :countMsg="countMsg"
        :countTask="taskMsg"
      ></ToggleSwitcher>
    </div>

    <template v-if="type === 'task'">
      <!-- TASK BODY LIST -->

      <EntriesTaskBody
        v-if="!isCreateMode"
        :id="{
          gant_operation_id: props.gantItem.id,
        }"
        @createTask="isCreateMode = true"
        @countUpdate="taskMsg = $event"
      />

      <!-- TASK BODY CREATE -->
      <EntriesTaskCreate
        v-if="isCreateMode"
        :gantItem="gantItem"
        :project_code="project_code"
        :mvz_code="mvz_code"
        :message_id="messageId"
        @submitStart="disableClose = true"
        @submitFinish="disableClose = false"
        @back="isCreateMode = false"
        @create="increaseTaskCount"
      />
    </template>

    <template v-if="type === 'message'">
      <!-- MESSAGE BODY LIST -->
      <EntriesMessageBody
        v-if="!isCreateMode"
        :id="{ gant_id: props.gantItem.id }"
        hide-title
        @createMessage="onCreateMessage"
        @createMessageAssignment="onCreateMessageAssignment"
      />

      <!-- MESSAGE BODY CREATE -->
      <EntriesMessageCreate
        v-if="isCreateMode"
        :gantItem="gantItem"
        :recipient="recipient"
        :title="gantItem.operation_name"
        :project_code="project_code"
        :mvz_code="mvz_code"
        @submitStart="disableClose = true"
        @submitFinish="disableClose = false"
        @back="isCreateMode = false"
        @create="increaseMsgCount"
      />
    </template>
  </DialogWindow>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { GanttItem } from 'src/api/models';
import { fetchMessagesCount } from 'src/api/api';

const emit = defineEmits(['create', 'close', 'open']);

const props = defineProps<{
  type: 'task' | 'message' | null;
  gantItem: GanttItem;
  project_code: string;
  mvz_code: string;
}>();

const type = ref<'task' | 'message'>(props.type ?? 'task');
const isCreateMode = ref(false);
const recipient = ref('');
const messageId = ref();
const countMsg = ref(-1);
const taskMsg = ref(-1);

const disableClose = ref(false);

const title = computed(() => {
  if (isCreateMode.value && type.value === 'task') {
    return 'Создать поручение';
  }
  if (isCreateMode.value && type.value === 'message') {
    return 'Создать сообщение';
  }
  return type.value === 'task' ? 'Поручения' : 'Сообщения';
});

function onCreateMessage(msgRecipient?: string) {
  recipient.value = msgRecipient ?? '';
  isCreateMode.value = true;
}

function onCreateMessageAssignment(_id: number) {
  type.value = 'task';
  messageId.value = _id;
  isCreateMode.value = true;
}

function increaseMsgCount() {
  countMsg.value += 1;
}

function increaseTaskCount() {
  taskMsg.value += 1;
}

async function loadMessagesCount() {
  try {
    const dataMessages = await fetchMessagesCount({
      gant_id: props.gantItem.id,
    });
    countMsg.value = dataMessages.count;
  } catch (fetchError) {
    countMsg.value = -1;
    console.log(fetchError);
  }
}

function onClose() {
  emit('close');
}

onMounted(async () => {
  await loadMessagesCount();
});

watch(isCreateMode, (val) => {
  if (!val) {
    recipient.value = '';
  }
});
</script>

<style scoped lang="scss"></style>
