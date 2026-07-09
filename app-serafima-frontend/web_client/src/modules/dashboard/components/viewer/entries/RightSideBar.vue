<template>
  <RightDialogPanel :modelValue="props.isOpenMsgPanelState" persistent>
    <DialogWindow :title="'Создать сообщение'" @close="emit('close')">
      <!--      Если вдруг будет разная логика на создание сообщений из разных виджетов -->
      <!--      <template v-if="msgPanelName === VidgetMsgPanelStateOptions.oper_news"></template>-->
      <!--      <template v-if="msgPanelName === VidgetMsgPanelStateOptions.milestoneNews"></template>-->

      <div class="flex justify-between q-mt-auto full-width">
        <div class="self-end full-width q-pa-sm custom-form-style">
          <q-form
            @submit="createTask"
            class="q-gutter-y-md"
            :disabled="isSubmitting ? true : undefined"
          >
            <SelectResponsibleUser
              v-model="selectedUserToMsg"
              :all-options="usersToSelectListOptions"
            />

            <ser-input
              v-model="msgForm.title"
              label="Тема сообщения"
              required="Тема сообщения обязательна"
            />
            <ser-textarea
              v-model="msgForm.message"
              label="Текст сообщения"
              required="Текст сообщения обязателен"
            />

            <!--            <q-checkbox-->
            <!--              v-model="msgForm.is_urgent"-->
            <!--              color="accent"-->
            <!--              label="Срочное сообщение"-->
            <!--              :class="{ 'text-weight-semibold': msgForm.is_urgent }"-->
            <!--            />-->

            <q-checkbox
              v-model="isShowCreatePoruchenieForm"
              color="accent"
              label="Создать поручение"
              :class="{ 'text-weight-semibold': isShowCreatePoruchenieForm }"
            />

            <template v-if="isShowCreatePoruchenieForm">
              <SelectOneUser v-model="user" />
              <!-- <SelectResponsibleUser
                v-model="selectedUserToPoruchenie"
                :all-options="usersToSelectListOptions"
              /> -->

              <ser-input
                v-model="poruchenieForm.title"
                label="Тема поручения"
                required="Тема сообщения обязательна"
              />
              <ser-textarea
                v-model="poruchenieForm.content"
                label="Текст поручения"
                required="Текст сообщения обязателен"
              />

              <ser-input-date
                v-model="poruchenieForm.control_date"
                label="Срок исполнения"
                :date-options="limitDateSelect"
                required
              />

              <q-checkbox
                v-model="poruchenieForm.is_urgent"
                color="accent"
                label="Срочное поручение"
                :class="{ 'text-weight-semibold': poruchenieForm.is_urgent }"
              />
            </template>

            <q-file
              outlined
              v-model="file"
              name="file"
              label="Файл"
              color="accent"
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

            <ser-submit-button :loading="isSubmitting" />
          </q-form>
        </div>
      </div>
    </DialogWindow>
  </RightDialogPanel>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';

import { AssignmentBody } from 'src/api/pneumatic/models';
import { InvestmentProject, MessageInVidgetBody } from 'src/api/models';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import dayjs from 'dayjs';
import { useMainStore } from 'stores/mainStore';
import {
  InvestmentProjectMessageBody,
  SourceType,
} from 'src/api/messages/models';
import { createInvestProjectMessage } from 'src/api/messages/api';
import {
  buildUrlAssignmentFromMessage,
  createAssignment,
} from 'src/api/pneumatic/api';
import { fetchInvestment } from 'src/api/api';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import {
  VidgetMsgPanelState,
  VidgetMsgPanelStateOptions,
} from 'components/dashboards/models';
import { useNotify } from 'src/composables/useNotify';

const emit = defineEmits(['close', 'refreshNews']);

const props = defineProps<{
  isOpenMsgPanelState: boolean;
  msgPanelName: VidgetMsgPanelState;
}>();

const { notifyError } = useNotify();
const mainStore = useMainStore();
const investProjectId = computed(() => mainStore.investmentProjectId);

const isSubmitting = ref(false);
const isShowCreatePoruchenieForm = ref(false);
const user = ref<ResponsibleUser | null>(null);
const msgForm = ref<MessageInVidgetBody>({
  invest_project_id: investProjectId.value,
  title: '',
  recipient: '',
  message: '',
  is_urgent: false,
});
const poruchenieForm = ref<AssignmentBody>({
  title: '',
  content: '',
  // assigned_to_email: 'aleshina_td@irkutskoil.ru', //
  responsibles: [],
  is_urgent: false,
  status: 'opened',
  control_date: '',
  files: null,
});
const responsibleUsers = ref<Array<ResponsibleUser>>([]);
const investmentList = ref<Array<InvestmentProject>>([]);
const usersToSelectListOptions = ref<{ label: string; value: string }[]>([]);
const selectedUserToMsg = ref<{ label: string; value: string }[]>([]);
// const selectedUserToPoruchenie = ref<{ label: string; value: string }[]>([]);
const file = ref<File | null>(null);

function limitDateSelect(date: string): boolean {
  return date > dayjs().format('YYYY/MM/DD');
}

onMounted(async () => {
  const response = await fetchInvestment();
  investmentList.value = response.investment_projects;

  const responseUsers = await fetchResponsibleUsersData();
  responsibleUsers.value = responseUsers?.users ?? [];

  responsibleUsers.value.forEach((i) => {
    usersToSelectListOptions.value.push({
      label: `${i.last_name} ${i.first_name} ${i.patronymic}`.replace(
        '  ',
        ' ',
      ),
      value: i.work_email,
    });
  });
});

watch(isShowCreatePoruchenieForm, () => {
  poruchenieForm.value.content = JSON.parse(
    JSON.stringify(msgForm.value.message),
  );
  poruchenieForm.value.title = JSON.parse(JSON.stringify(msgForm.value.title));

  const userMsgEmail = selectedUserToMsg.value?.[0]?.value;

  if (userMsgEmail && !user.value) {
    const firstUser = mainStore.getUsersByEmail(userMsgEmail)?.[0];
    if (firstUser) {
      user.value = firstUser;
    }
  }
});

async function createTask() {
  let selectedValuesString: string;

  if (selectedUserToMsg.value.length === 0) {
    selectedValuesString =
      investmentList.value.find((i) => i.id === investProjectId.value)?.name ??
      '';
  } else {
    selectedValuesString = selectedUserToMsg.value
      .map((i) => i.value)
      .filter((i) => i !== '')
      .join(', ');
  }

  const investProjectMessage: InvestmentProjectMessageBody = {
    invest_project_id: investProjectId.value,
    title: msgForm.value.title,
    recipient: selectedValuesString,
    message: msgForm.value.message,
    is_urgent: msgForm.value.is_urgent ?? false,
    file: file.value,
  };

  let sourceType: SourceType = 'oper';

  if (props.msgPanelName === VidgetMsgPanelStateOptions.milestoneNews) {
    sourceType = 'milestone';
  }

  let message = null;

  isSubmitting.value = true;

  try {
    message = await createInvestProjectMessage(
      investProjectMessage,
      sourceType,
    );
  } catch (err) {
    console.warn(err);
    notifyError(err, 'При создании сообщения возникла ошибка');
    return;
  } finally {
    isSubmitting.value = false;
  }

  if (isShowCreatePoruchenieForm.value && message) {
    const fullURL = buildUrlAssignmentFromMessage();
    const controlDate = dayjs(
      poruchenieForm.value.control_date,
      'DD.MM.YYYY',
    ).format('YYYY-MM-DD');
    const formData = new FormData();
    formData.append('title', poruchenieForm.value.title);
    formData.append('content', poruchenieForm.value.content);
    formData.append('control_date', controlDate);
    formData.append('is_urgent', String(poruchenieForm.value.is_urgent));
    formData.append('status', 'assigned');
    formData.append('message_id', String(message.id));
    if (user.value?.email) {
      formData.append('responsibles', user.value.work_email);
    }

    try {
      isSubmitting.value = true;
      await createAssignment(fullURL, formData);
    } catch (err) {
      console.warn(err);
      notifyError(err, 'При создании поручения возникла ошибка');
      return;
    } finally {
      isSubmitting.value = false;
    }
  }

  msgForm.value = {
    invest_project_id: investProjectId.value,
    title: '',
    recipient: '',
    message: '',
    is_urgent: false,
  };

  poruchenieForm.value = {
    title: '',
    content: '',
    responsibles: [],
    is_urgent: false,
    status: 'opened',
    control_date: '',
    files: null,
  };

  emit('close');
  emit('refreshNews');
}
</script>

<style scoped></style>
