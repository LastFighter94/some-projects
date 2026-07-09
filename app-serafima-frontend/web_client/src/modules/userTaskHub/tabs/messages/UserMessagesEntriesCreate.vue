<template>
  <div class="flex justify-between full-height">
    <div
      class="full-width self-start"
      :style="`height: calc(100% - ${refForm?.offsetHeight}px)`"
    >
      <q-scroll-area style="height: 100%; max-width: 300px">
        <EntriesMessageList :messages="messages" hide-actions />
      </q-scroll-area>
    </div>
    <div class="self-end full-width q-pa-sm" ref="refForm">
      <q-form @submit="submitMessage" class="q-gutter-y-md">
        <SelectResponsibleUser
          v-model="selectedUser"
          :all-options="usersToSelectListOptions"
        />
        <ser-input
          v-model="form.title"
          label="Тема сообщения"
          required="Тема сообщения обязательна"
        />
        <ser-textarea
          v-model="form.message"
          label="Текст сообщения"
          required="Текст сообщения обязателен"
        />

        <!-- TODO: перенести в form -->
        <q-file
          v-model="file"
          outlined
          name="file"
          label="Файл"
          max-file-size="52428800"
          color="accent"
          @rejected="
            notifyError(
              null,
              'Невозможно прикрепить файл. Максимальный размер файла 50Мб.',
            )
          "
        >
          <template v-slot:prepend>
            <q-icon name="attach_file" />
          </template>
          <template v-slot:append v-if="file">
            <q-icon
              name="close"
              color="tertiary"
              class="cursor-pointer"
              size="18px"
              @click.stop.prevent="file = null"
            />
          </template>
        </q-file>

        <ser-submit-button />
      </q-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { createResponseMessage, getResponseMessages } from 'src/api/api';
import { MessageBody, Message } from 'src/api/messages/models';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';

const emit = defineEmits(['create', 'close', 'back']);

const props = defineProps<{
  rootMessageId: string | number;
  recipient?: string;
  title?: string;
}>();

const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);
const responsibleUsers = ref<Array<ResponsibleUser>>([]);
const selectedUser = ref<{ label: string; value: string }[]>([]);

const usersToSelectListOptions = ref<{ label: string; value: string }[]>([]);
const messages = ref<Array<Message>>([]);

const form = ref<MessageBody>({
  recipient: props.recipient ?? '',
  title: props.title ?? '',
  message: '',
});

const file = ref<File | null>(null);
const refForm = ref<HTMLElement | null>(null);

async function submitMessage() {
  isLoading.value = true;

  if (selectedUser.value.length === 0) {
    return;
  }

  const selectedValuesString = selectedUser.value
    .map((i) => i.value)
    .filter((i) => i !== '')
    .join(', ');

  try {
    await createResponseMessage({
      parent_message_id: props.rootMessageId,
      recipient: selectedValuesString,
      title: form.value.title,
      message: form.value.message,
      file: file.value,
    });

    notifySuccess('Сообщение создано');

    emit('create');
    emit('back');
  } catch (error) {
    console.log(error);
    notifyError(error, 'Сообщение не создано');
  } finally {
    isLoading.value = false;
  }
}

// Ответственные пользователи в форме
async function fillResponsibleUsers() {
  const responseUsers = await fetchResponsibleUsersData();
  responsibleUsers.value = responseUsers?.users ?? [];

  responsibleUsers.value.forEach((i) => {
    usersToSelectListOptions.value.push({
      label: `${i.first_name} ${i.last_name} ${i.patronymic}`.replace(
        '  ',
        ' ',
      ),
      value: i.work_email,
    });
  });
}

async function loadResponseMessages(id: string | number) {
  try {
    const response = await getResponseMessages(id);
    messages.value = response.messages;
  } catch (error) {
    console.log(error);
  }
}

onMounted(async () => {
  await loadResponseMessages(props.rootMessageId);
  await fillResponsibleUsers();
});
</script>

<style scoped lang="scss"></style>
