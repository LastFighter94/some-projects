<template>
  <div class="full-height q-pa-lg">
    <ErrorData v-if="error" :error="error" />
    <template v-else>
      <RolesTable
        v-model="tableData"
        v-model:defaultRoleId="defaultRoleId"
        :loading="isLoading"
        :changeRoleButtonActive="changeRoleButtonActive"
        @onOpenCreate="handleOpenCreate"
        @onMenuSelect="handleMenuSelect"
        @onOpenChangeDefaultRole="handleOpenChangeDefaultRole"
      />
      <RoleCreateDialog
        v-model="showCreate"
        :loading="isSubmitting"
        @onSubmit="handleCreateRole"
      />
      <RoleHistoryDialog
        v-if="!isLoading"
        v-model="showHistory"
        :loading="isSubmitting"
        :selectedRoleHistorySteps="selectedRoleHistorySteps"
      />
      <RoleCopyDialog
        v-model="showCopy"
        :loading="isSubmitting"
        @onSubmit="handleCopyRole"
      />
      <RoleChangeDefaultDialog
        v-model="showChangeDefaultRoleDialog"
        @onSubmit="handleSubmitChangeDefaultRole"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';

import { useNotify } from 'src/composables/useNotify';
//
import {
  fetchUserRoles,
  createUserRole,
  copyUserRole,
  deleteUserRole,
  editUserRole,
  getUserRoleHistory,
} from 'src/api/roles/api';
import {
  actions,
  UserRole,
  MenuAction,
  RoleHistoryStep,
} from 'src/api/roles/models';

const router = useRouter();
const { notifyError, notifySuccess } = useNotify();

const tableData = ref<UserRole[]>([]);
const error = ref<null | unknown>(null);
const showCreate = ref(false);
const showHistory = ref(false);
const showChangeDefaultRoleDialog = ref(false);
const copyRow = ref<UserRole | null>(null);
const isLoading = ref(false);
const isSubmitting = ref(false);
const selectedRoleHistorySteps = ref<RoleHistoryStep[]>([]);
const initDefaultRoleId = ref<number | null>(null);
const defaultRoleId = ref<number | null>(null);

const showCopy = computed({
  get: () => !!copyRow.value,
  set: (value: boolean) => {
    if (!value) {
      copyRow.value = null;
    }
  },
});

const changeRoleButtonActive = computed(
  () =>
    defaultRoleId.value !== null &&
    initDefaultRoleId.value !== defaultRoleId.value,
);

const handleOpenChangeDefaultRole = () => {
  showChangeDefaultRoleDialog.value = true;
};

const handleOpenCreate = () => {
  showCreate.value = true;
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    const userRolesResponse = await fetchUserRoles();

    tableData.value = userRolesResponse?.roles ?? [];

    const defaultRole = userRolesResponse?.roles.find(
      (item) => item.is_default === true,
    );

    if (defaultRole) {
      const { id } = defaultRole;

      initDefaultRoleId.value = id;
      defaultRoleId.value = id;
    }
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
};

const handleCreateRole = async (formValues: UserRole) => {
  isSubmitting.value = true;

  try {
    await createUserRole(formValues);

    notifySuccess('Роль успешно создана');

    showCreate.value = false;

    await fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleCopyRole = async (formValues: UserRole) => {
  if (!copyRow.value) return;

  isSubmitting.value = true;

  try {
    await copyUserRole({
      ref_role: copyRow.value.id,
      name: formValues.name,
      description: formValues.description,
    });

    notifySuccess('Роль успешно скопирована');

    showCopy.value = false;

    await fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleDeleteRole = async (row: UserRole) => {
  const { id } = row;

  isLoading.value = true;

  try {
    await deleteUserRole(id);

    await fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleShowHistory = async (row: UserRole) => {
  const { id } = row;

  isLoading.value = true;
  showHistory.value = true;

  const res = await getUserRoleHistory(id);
  selectedRoleHistorySteps.value = res.items;

  isLoading.value = false;
};

const handleMenuSelect = (action: MenuAction, row: UserRole) => {
  switch (action) {
    case actions.edit:
      router.push({
        name: 'settings-roles-edit',
        params: {
          id: row.id,
        },
      });

      break;

    case actions.copy:
      copyRow.value = row;
      showCopy.value = true;

      break;

    case actions.delete:
      handleDeleteRole(row);

      break;

    case actions.getHistory:
      handleShowHistory(row);

      break;
    default:
      console.warn('Action not found');
  }
};

const handleSubmitChangeDefaultRole = async () => {
  isLoading.value = true;
  showChangeDefaultRoleDialog.value = false;

  try {
    await editUserRole(
      {
        is_default: true,
      },
      Number(defaultRoleId.value),
    );

    notifySuccess('Изменения сохранены');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>
