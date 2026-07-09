<template>
  <q-page class="full-height">
    <UserTaskHubTabs
      v-if="user?.id && !loadingStore.isLoading"
      v-model:tabName="tabName"
    >
      <template #deviation>
        <UserDeviationsPanel :userId="user.id" />
      </template>

      <template #messages>
        <UserMessagesPanel :userId="user.id" />
      </template>

      <template #assignments>
        <UserAssignmentsPanel
          :email="user.work_email"
          :isAllAssignmentsAllowed="isFetchAllAssignmentsAllowed"
        />
      </template>

      <template #camunda>
        <UserCamundaPanel
          :email="user.work_email"
          :isAllAssignmentsAllowed="isFetchAllAssignmentsAllowed"
        />
      </template>
    </UserTaskHubTabs>

    <ErrorData v-if="!loadingStore.isLoading && error" :error="error" />
    <ErrorData
      v-else-if="!loadingStore.isLoading && !user"
      label="Пользователь не зарегистрирован в системе"
    />
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useStore } from 'src/stores/useStore';
import { useRouteTab } from 'src/modules/userTaskHub/helpers/useRouteTab';

const { userStore, loadingStore, mainStore } = useStore();

const user = ref(userStore.user);
const error = ref<null | unknown>(null);

const { tabName } = useRouteTab('user', 'deviation');

const isFetchAllAssignmentsAllowed = userStore.hasPermission(
  'all_assignment_read',
);

onMounted(mainStore.loadResponsibleUsers);
</script>

<style scoped lang="scss"></style>
