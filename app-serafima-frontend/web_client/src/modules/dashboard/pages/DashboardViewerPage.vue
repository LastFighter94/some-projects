<template>
  <q-page class="full-height">
    <NoInvestPanel />

    <ErrorData v-if="!loadingStore.isLoading && error" :error="error" />

    <NoData v-if="!dashboard?.length" no-main label="Дашборд в разработке" />

    <!-- BODY -->
    <DashboardViewerBody
      v-if="isCorrectProjectId && dashboard?.length"
      v-model:tabName="tabName"
      :dashboard
      @emit-event="handleComponentEvent"
    />

    <!-- HEADER -->
    <TeleportTarget to="#header-title">
      <DashboardHeaderTitle />
    </TeleportTarget>
    <TeleportTarget to="#header-center">
      <DashboardHeader />
    </TeleportTarget>
    <TeleportTarget to="#header-actions">
      <MoreMenu
        v-if="showActionMenu"
        :items="actionOptions"
        :payload="{}"
        @select="handleMenuSelect"
      />
    </TeleportTarget>

    <!-- Right Dialog Panels -->
    <DashboardViewerRightPanelUpload />
    <DashboardViewerRightPanelMessages />
    <DashboardViewerRightPanelDecisions
      :dashboard
      :tabName="tabName"
      @on-submit-create="handleCreateDecision"
      @on-submit-edit="handleEditDecision"
      @on-submit-delete="handleDeleteDecision"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue';

import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'src/stores/useStore';
import { useInvestmentProject } from 'src/composables/useInvestmentProject';
import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';
import { useNotify } from 'src/composables/useNotify';
import { usePermissions } from 'src/composables/usePermissions';

import { transformDotsToDash } from 'src/common/formatDate';

import {
  fetchDecisions,
  createDecision,
  updateDecision,
  deleteDecision,
} from 'src/api/decisions/api';
import { IDecisionFormValues } from 'src/api/decisions/models';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import { fetchDashboard } from '../api/api';

const route = useRoute();
const router = useRouter();
const dashboardStore = useDashboardStore();
const { isCorrectProjectId, currentCluster } = useInvestmentProject();
const { loadingStore, mainStore, decisionStore } = useStore();
const { notifyError, notifySuccess } = useNotify();
const { isUserHasPermission } = usePermissions();

const actions = {
  addDecision: 'addDecision',
  masterReport: 'masterReport',
};

const error = ref<null | unknown>(null);
const key = ref();
const dashboard = ref();

const actionOptions = computed(() => [
  {
    label: 'Добавить решение',
    action: actions.addDecision,
    icon: 'add',
    hidden: () => !isUserHasPermission('decision_create'),
  },
  {
    label: 'Мастер-отчет',
    action: actions.masterReport,
    icon: 'description',
    hidden: () => !isUserHasPermission('master_report_create'),
  },
]);

const showActionMenu = computed(
  () =>
    isUserHasPermission('decision_create') ||
    isUserHasPermission('master_report_create'),
);

const tabName = computed<string>({
  get() {
    return (route.params.tab as string) || '';
  },

  set(value) {
    router.push({
      name: 'dashboard',
      params: { tab: value, key: key.value },
    });
  },
});

const currentTab = computed(() =>
  dashboard.value.find((item: { uid: string }) => item.uid === tabName.value),
);

const monitoring = computed(
  () => (mainStore.filters.monitoring ?? []) as string[],
);

async function fetchData() {
  if (!key.value) {
    return;
  }

  loadingStore.startLoading();
  try {
    const response = await fetchDashboard(`${key.value}`);

    dashboard.value = response?.data ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

async function replaceUrlAndFetchData() {
  key.value =
    (route.params.key as string) || mainStore.investmentProjectId || 'default';
  tabName.value = (route.params.tab as string) || '';

  router.replace({
    name: 'dashboard',
    params: { key: key.value, tab: tabName.value },
  });

  if (key.value) {
    await fetchData();
  }
}

function handleComponentEvent(name: string, data: unknown) {
  if (name === 'openCreateMsgPanel') {
    dashboardStore.nameCreateMsgPanel = data as string;
  }
}

function checkDecisionConditions() {
  if (!currentCluster.value) {
    notifyError(null, 'У выбранного проекта нет кластера');

    return false;
  }

  if (monitoring.value.length === 0) {
    notifyError(null, 'Пожалуйста, укажите мониторинг');

    return false;
  }

  return true;
}

async function handleOpenDecision() {
  try {
    const isAllowed = checkDecisionConditions();

    if (isAllowed === false) {
      return;
    }

    dashboardStore.openDecisionPanel();
    decisionStore.setDecisionsLoaded(false);

    const { data: decisions } = await fetchDecisions({
      cluster_id: currentCluster.value?.id,
      monitoring: monitoring.value[0],
      monitoring_tab: currentTab.value.label,
    });

    decisionStore.setDecisionsList(decisions);
    decisionStore.setDecisionsLoaded(true);

    if (decisionStore.isResponsibleUsersLoaded === false) {
      const { users } = await fetchResponsibleUsersData();

      decisionStore.setResponsibleUsersList(users);
      decisionStore.setResponsibleUsersLoaded(true);
    }
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  }
}

async function handleCreateDecision(
  {
    formValues,
  }: {
    formValues: IDecisionFormValues;
  },
  callback: () => void,
) {
  try {
    const isAllowed = checkDecisionConditions();

    if (isAllowed === false) {
      return;
    }

    const { content, responsible, control_date: controlDate } = formValues;

    const result = await createDecision({
      cluster_id: currentCluster.value?.id,
      monitoring: monitoring.value[0],
      monitoring_tab: currentTab.value.label,
      content,
      responsible,
      control_date: transformDotsToDash(controlDate),
    });

    decisionStore.unshiftDecisionsList(result);

    notifySuccess('Решение добавлено');

    callback();
  } catch (e) {
    console.log(e);
    notifyError(e, 'Произошла ошибка');
  }
}

async function handleEditDecision(
  {
    formValues,
    id,
  }: {
    formValues: IDecisionFormValues;
    id: number;
  },
  callback: () => void,
) {
  try {
    const { content, responsible, control_date: controlDate } = formValues;
    const payload = {
      content,
      responsible,
      control_date: transformDotsToDash(controlDate),
    };

    await updateDecision(id, payload);

    notifySuccess('Решение обновлено');

    decisionStore.updateDecisionById(id, payload);

    callback();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  }
}

async function handleDeleteDecision({ id }: { id: number }) {
  try {
    await deleteDecision(id);

    notifySuccess('Решение удалено');

    decisionStore.deleteDecisionById(id);
  } catch (e) {
    console.log(e);
    notifyError(e, 'Произошла ошибка');
  }
}

function handleMenuSelect(action: string) {
  switch (action) {
    case actions.addDecision:
      handleOpenDecision();

      break;
    case actions.masterReport:
      {
        const isAllowed = checkDecisionConditions();

        if (isAllowed === false) {
          return;
        }

        router.push({ name: 'master-report' });
      }
      break;
    default:
      console.log('No action found');
  }
}

onMounted(async () => {
  await replaceUrlAndFetchData();
});

watch(() => route.params.key, replaceUrlAndFetchData);
</script>

<style scoped lang="scss"></style>
