<template>
  <div class="q-pa-lg">
    <div class="master-report-main">
      <div class="master-report-main__content">
        <q-card>
          <q-card-section>
            <table class="master-report-table text-subtitle2">
              <tbody>
                <tr>
                  <td class="text-tertiary q-pr-md">Мониторинг:</td>
                  <td>{{ monitoring[0] }}</td>
                </tr>
                <tr>
                  <td class="text-tertiary q-pr-md">Кластер:</td>
                  <td>{{ currentCluster?.name }}</td>
                </tr>
              </tbody>
            </table>
            <q-form
              class="master-report-form q-mt-md"
              @submit="handleSubmitForm"
            >
              <ser-input
                v-model="formValues.registration_number"
                label="Регистрационный номер"
                required="Укажите регистрационный номер"
              />
              <div class="text-subtitle2">
                Дополнительные участники
                <span class="text-tertiary">
                  <q-chip
                    size="sm"
                    :color="
                      formValues.additional_members.length > 0 ? 'accent' : ''
                    "
                    :text-color="
                      formValues.additional_members.length > 0 ? 'white' : ''
                    "
                  >
                    {{ formValues.additional_members.length }}
                  </q-chip>
                </span>
              </div>
              <template v-if="formValues.additional_members.length > 0">
                <template
                  v-for="(item, index) in formValues.additional_members"
                  :key="index"
                >
                  <MasterReportAdditionalMemberItem
                    v-model="formValues.additional_members[index]"
                    :user-options="userOptions"
                    @handle-remove="() => handleRemoveAdditionalMember(index)"
                  />
                </template>
              </template>
              <q-btn
                flat
                noCaps
                unelevated
                color="accent"
                icon="add"
                label="Добавить участника"
                @click="handleAddAdditionalMember"
              />
              <div class="master-report-form__controls q-mt-lg">
                <ser-submit-button
                  :label="
                    isEdit === true
                      ? 'Обновить Мастер-отчет'
                      : 'Сформировать Мастер-отчет'
                  "
                  :loading="isLoading"
                  :disabled="isLoading"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>

        <div v-if="masterReportData" class="q-mt-lg">
          <div class="text-h6 q-mb-md">Сформированный мастер отчет</div>
          <q-card>
            <q-card-section>
              <div class="q-mb-md">{{ masterReportData.file_name }}</div>
              <q-btn
                :href="masterReportData.download_link"
                target="_blank"
                color="accent"
                icon="file_download"
                label="Скачать"
                noCaps
                unelevated
              />
            </q-card-section>
          </q-card>
        </div>
      </div>
      <div
        v-if="masterReportData?.open_cloud_link"
        class="master-report-main__aside"
      >
        <q-card class="full-height">
          <q-card-section class="full-height">
            <iframe
              :src="masterReportData.open_cloud_link"
              width="100%"
              height="100%"
            />
          </q-card-section>
        </q-card>
      </div>
    </div>
    <div v-if="history && history.length > 0" class="q-mt-lg">
      <div class="text-h6 q-mb-md">История отчетов</div>
      <q-table
        :rows="history"
        :columns="historyColumns"
        :pagination="{ rowsPerPage: 10 }"
        row-key="id"
        class="app-table"
        separator="cell"
        flat
        bordered
      >
        <template #body-cell-monitoring="{ value }">
          <q-td>
            {{ value.full_name }}
          </q-td>
        </template>
        <template #body-cell-author="{ value }">
          <q-td>
            {{ value.full_name }}
          </q-td>
        </template>
        <template #body-cell-actions="{ row }">
          <q-td>
            <q-btn
              :href="row.open_cloud_link"
              icon="visibility"
              color="accent"
              target="_blank"
              dense
              flat
              no-caps
              class="q-mr-md"
            >
              <q-tooltip> Посмотреть в nextcloud </q-tooltip>
            </q-btn>
            <q-btn
              :href="row.download_link"
              icon="o_file_download"
              color="accent"
              target="_blank"
              dense
              flat
              no-caps
            >
              <q-tooltip> Скачать отчёт </q-tooltip>
            </q-btn>
          </q-td>
        </template>
        <template #no-data="{ message }">
          <TableNoData :message="message" />
        </template>
      </q-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import { useStore } from 'src/stores/useStore';
import { useInvestmentProject } from 'src/composables/useInvestmentProject';
import { useNotify } from 'src/composables/useNotify';

import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import {
  fetchMasterReport,
  generateMasterReport,
  updateMasterReport,
  fetchMasterReportHistory,
} from 'src/api/masterReport/api';

import { getUserFullName } from 'src/common/formatText';
import { sortAlphabeticallyByKey } from 'src/common/sort';
import { getColumn, getColumnDate } from 'src/common/tablesHelper';

import { IAdditionalMember, IMasterReport } from 'src/api/masterReport/models';

interface SelectOption {
  label: string;
  value: number;
}

const historyColumns = [
  getColumn('monitoring', { label: 'Мониторинг' }),
  getColumnDate('created_at', { label: 'Дата формирования отчета' }),
  getColumnDate('updated_at', { label: 'Дата изменения отчета' }),
  getColumn('author', { label: 'Автор отчета' }),
  getColumn('actions', { label: '' }),
];

const ADDITIONAL_MEMBER_FIELDS = {
  name: '',
  position: '',
  side: '',
};

const router = useRouter();
const { mainStore, loadingStore } = useStore();
const { currentCluster } = useInvestmentProject();
const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);
const masterReportData = ref<IMasterReport>();
const userOptions = ref<SelectOption[]>([]);
const formValues = ref<{
  registration_number: string;
  additional_members: IAdditionalMember[];
}>({
  registration_number: '',
  additional_members: [],
});
const history = ref();

const monitoring = computed(
  () => (mainStore.filters.monitoring ?? []) as string[],
);

const isEdit = computed(() => masterReportData.value !== undefined);

const handleAddAdditionalMember = () => {
  formValues.value.additional_members.push({ ...ADDITIONAL_MEMBER_FIELDS });
};

const handleRemoveAdditionalMember = (index: number) => {
  formValues.value.additional_members.splice(index, 1);
};

const handleSubmitForm = async () => {
  isLoading.value = true;

  try {
    const payload = {
      monitoring_version: monitoring.value[0],
      cluster_id: Number(currentCluster.value?.id),
      registration_number: formValues.value.registration_number,
      additional_members: formValues.value.additional_members,
    };

    if (isEdit.value === true) {
      const result = await updateMasterReport(
        Number(masterReportData.value?.id),
        payload,
      );

      masterReportData.value = { ...result };

      notifySuccess('Мастер отчет обновлён');

      return;
    }

    const result = await generateMasterReport(payload);

    masterReportData.value = { ...result };

    notifySuccess('Мастер отчет сформирован');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const setFormValues = ({
  registration_number: registrationNumber,
  additional_members: additionalMembers,
}: IMasterReport) => {
  formValues.value = {
    registration_number: registrationNumber || '',
    additional_members: additionalMembers || [],
  };
};

const fetchData = async () => {
  try {
    const data = await fetchMasterReport({
      cluster_id: Number(currentCluster.value?.id),
      monitoring_version: monitoring.value[0],
    });

    if (data) {
      masterReportData.value = data;

      setFormValues({ ...data });

      const result = await fetchMasterReportHistory({
        cluster_id: Number(currentCluster.value?.id),
      });

      history.value = result;
    }
  } catch (e) {
    console.log(e);
  }
};

const init = async () => {
  loadingStore.startLoading();

  try {
    if (!monitoring.value || monitoring.value.length === 0) {
      router.push({
        name: 'dashboard',
      });

      return;
    }

    fetchData();

    const { users } = await fetchResponsibleUsersData();

    const result = users.map((item) => ({
      value: getUserFullName(item),
      label: getUserFullName(item),
    }));

    userOptions.value = sortAlphabeticallyByKey(
      result,
      'label',
    ) as unknown as SelectOption[];
    loadingStore.stopLoading();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    loadingStore.stopLoading();
  }
};

onMounted(init);
</script>

<style lang="scss" scoped>
.master-report-main {
  display: flex;
  width: 100%;
  gap: 16px;

  @media (max-width: 1440px) {
    flex-direction: column;
  }
}

.master-report-main__content {
  width: 100%;
  max-width: 1024px;

  @media (max-width: 1440px) {
    max-width: 100%;
  }
}

.master-report-main__aside {
  width: 100%;
  max-width: 768px;

  @media (max-width: 1440px) {
    max-width: 100%;
  }
}

.master-report-form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.master-report-form__controls {
  align-self: flex-end;
}
</style>
