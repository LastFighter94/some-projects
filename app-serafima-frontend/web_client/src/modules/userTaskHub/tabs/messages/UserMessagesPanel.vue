<template>
  <!-- BODY -->
  <div class="full-height">
    <!-- LOADING -->
    <GridLoader v-if="isLoading" />
    <ErrorData v-else-if="!isLoading && error" :error="error" />

    <!-- CONTENT -->
    <template v-else>
      <div>
        <div class="text-h5">Сообщения</div>
        <UserMessagesTable :dataRaw @answer="openMessagesCreate" />
      </div>
    </template>

    <RightDialogPanel
      :modelValue="!!activeMessage"
      @close="closeMessagesCreate"
    >
      <DialogWindow
        title="Ответить на сообщение"
        :isShowBack="false"
        @close="closeMessagesCreate"
      >
        <UserMessagesEntriesCreate
          v-if="activeMessage"
          :root-message-id="activeMessage.id"
          :recipient="activeMessage.created_by"
          @create="closeMessagesCreate"
        />
      </DialogWindow>
    </RightDialogPanel>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchUserMessages } from 'src/api/user/api';
import { UserMessages } from 'src/api/user/models';

const props = defineProps<{ userId: number }>();

const isLoading = ref(false);
const error = ref<null | unknown>(null);

const dataRaw = ref<Array<UserMessages>>([]);
const activeMessage = ref<UserMessages | null>(null);

function openMessagesCreate(msg: UserMessages) {
  activeMessage.value = msg;
}

function closeMessagesCreate() {
  activeMessage.value = null;
}

async function fetchData() {
  isLoading.value = true;
  try {
    const response = await fetchUserMessages(props.userId);
    dataRaw.value = response.messages;
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  await fetchData();
});
</script>

<style scoped lang="scss"></style>
