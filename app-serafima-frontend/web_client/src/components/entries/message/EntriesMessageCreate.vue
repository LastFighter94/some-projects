<template>
  <div class="flex justify-between q-mt-auto">
    <div class="self-end full-width q-pa-sm custom-form-style">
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
        <q-file outlined v-model="file" name="file" label="Файл" color="accent">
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
import { computed, onMounted, ref } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { GanttItem, InvestmentProject, ProjectCard } from 'src/api/models';
import {
  createProjectMessage,
  createOperationMessage,
  fetchInvestment,
} from 'src/api/api';
import {
  MessageBody,
  ProjectMessageBody,
  OperationMessageBody,
} from 'src/api/messages/models';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { useMainStore } from 'stores/mainStore';

const emit = defineEmits([
  'create',
  'close',
  'back',
  'submitStart',
  'submitFinish',
]);

const props = defineProps<{
  gantItem?: GanttItem | null;
  kanbanItem?: ProjectCard;
  recipient?: string;
  title?: string;
  project_code?: string;
  mvz_code?: string;
}>();

const { notifyError, notifySuccess } = useNotify();

const mainStore = useMainStore();
const investProjectId = computed(() => mainStore.investmentProjectId);

const isLoading = ref(false);
const investmentList = ref<Array<InvestmentProject>>([]);
const responsibleUsers = ref<Array<ResponsibleUser>>([]);
const selectedUser = ref<{ label: string; value: string }[]>([]);

const usersToSelectListOptions = ref<{ label: string; value: string }[]>([]);

const form = ref<MessageBody>({
  recipient: props.recipient ?? '',
  title: props.title ?? '',
  message: '',
});

const file = ref<File | null>(null);

async function submitMessage() {
  isLoading.value = true;

  let selectedValuesString: string;

  if (selectedUser.value.length === 0) {
    selectedValuesString =
      investmentList.value.find((i) => i.id === investProjectId.value)?.name ??
      '';
  } else {
    selectedValuesString = selectedUser.value
      .map((i) => i.value)
      .filter((i) => i !== '')
      .join(', ');
  }

  try {
    emit('submitStart');
    if (props.kanbanItem) {
      const projectMessageBody: ProjectMessageBody = {
        project_code: props.kanbanItem.project_code ?? '',
        mvz_code: props.kanbanItem.mvz_code ?? '',
        recipient: selectedValuesString,
        title: form.value.title,
        message: form.value.message,
        file: file.value,
      };
      await createProjectMessage(projectMessageBody);
    }

    if (props.gantItem && props.mvz_code && props.project_code) {
      const operationMessageBody: OperationMessageBody = {
        gant_operation_id: props.gantItem.id,
        project_code: props.project_code,
        mvz_code: props.mvz_code,
        operation_name: props.gantItem.operation_name,
        recipient: selectedValuesString,
        title: form.value.title,
        message: form.value.message,
        file: file.value,
      };
      await createOperationMessage(operationMessageBody);
    }

    notifySuccess('Сообщение создано');

    emit('create');
    emit('back');
  } catch (error) {
    console.log(error);
    notifyError(error, 'Сообщение не создано');
  } finally {
    isLoading.value = false;
    emit('submitFinish');
  }
}

onMounted(async () => {
  const response = await fetchInvestment();
  investmentList.value = response.investment_projects;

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
});
</script>

<style scoped lang="scss"></style>
