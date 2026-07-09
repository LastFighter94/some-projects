<template>
  <ser-breadcrumbs>
    <q-breadcrumbs>
      <q-breadcrumbs-el
        label="Настройки"
        to="/settings/roles"
        icon="settings"
      />
      <q-breadcrumbs-el label="Роли пользователя" to="/settings/roles" />
      <q-breadcrumbs-el :label="String(roleId)" />
    </q-breadcrumbs>
  </ser-breadcrumbs>
  <div class="q-pa-lg">
    <template v-if="formValues.id">
      <div class="q-mb-md">
        <div class="text-h6">
          {{ name }}
          <q-btn
            dense
            flat
            icon="edit"
            class="q-ml-md"
            @click="handleOpenEdit"
          />
        </div>
        <span>{{ description }}</span>
      </div>
      <div class="q-mb-md">
        <q-checkbox
          :model-value="formValues.is_default"
          label="Роль по умолчанию"
          @update:model-value="handleChangeDefault"
        />
      </div>
    </template>
    <div class="row items-end justify-between q-mb-md gap-sm">
      <UserInput
        v-model="searchValue"
        placeholder="Найти"
        class="search"
        search-input
        with-icon
      />
      <div class="row">
        <RoleEditFormNewPermission
          :permissions="computedPermissionOptions"
          @onSubmit="handleAddPermissions"
        />
        <q-btn
          v-if="selected?.length > 0"
          icon="delete_outline"
          color="negative"
          label="Удалить"
          class="q-ml-md"
          no-caps
          unelevated
          @click="handleMassRemove"
        />
      </div>
    </div>
    <RoleEditPermissionsTable
      v-model:selected="selected"
      :permissions="filteredRows"
      :loading="isLoading"
      @onToggleActive="handleToggleActive"
      @onRemove="handleRemove"
    />
  </div>
  <RoleCreateDialog
    v-model="showEditForm"
    :item="formValues"
    @onSubmit="handleSubmitEdit"
  />
  <RoleChangeDefaultDialog
    v-model="showChangeDefaultRoleDialog"
    @onSubmit="handleSubmitChangeDefaultRole"
  />
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';

import { useNotify } from 'src/composables/useNotify';

import {
  fetchUserRoleById,
  addUserRolePermissions,
  editUserRole,
} from 'src/api/roles/api';
import { fetchPermissions } from 'src/api/permissions/api';

import { UserRole } from 'src/api/roles/models';
import { Permission, RolePermission } from 'src/api/permissions/models';

const route = useRoute();
const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);
const showEditForm = ref(false);
const showChangeDefaultRoleDialog = ref(false);
const formValues = ref<UserRole>({
  name: '',
  id: 0,
  permissions: [],
  description: '',
  is_default: false,
});
const permissionOptions = ref<Permission[]>([]);
const searchValue = ref<string>('');
const selected = ref<RolePermission[]>([]);

const roleId = computed(() => route.params.id);
const name = computed(() => formValues.value?.name);
const description = computed(() => formValues.value?.description);
const rows = computed(() => formValues.value?.permissions);
const computedPermissionOptions = computed(() =>
  permissionOptions.value.filter(({ id }) => {
    const { permissions } = formValues.value;

    return permissions.find((item) => item.id === id) === undefined;
  }),
);

const filterBySearch = (item: Permission) =>
  item.name.toLowerCase().includes(searchValue.value.toLowerCase());

const filteredRows = computed<Permission[]>(() =>
  [...rows.value]?.filter(filterBySearch),
);

const handleOpenEdit = () => {
  showEditForm.value = true;
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    selected.value = [];

    const data = await fetchUserRoleById(String(roleId.value));

    formValues.value = data;

    if (permissionOptions.value.length > 0) {
      return;
    }

    const { items } = await fetchPermissions();

    permissionOptions.value = items;
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const transformPermittionsForRest = (payload: RolePermission[]) =>
  payload.map(({ id, is_active: isActive }) => ({
    id: Number(id),
    is_active: Boolean(isActive),
  }));

const handleAddPermissions = async (payload: RolePermission[]) => {
  isLoading.value = true;

  try {
    const newPermittions = payload.map((item) => ({
      ...item,
      is_active: true,
    }));

    const result = [...formValues.value.permissions, ...newPermittions];

    const permissions = transformPermittionsForRest(result);

    await addUserRolePermissions({
      id: Number(roleId.value),
      permissions,
    });

    notifySuccess('Разрешения успешно добавлены');

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleToggleActive = async (id: number) => {
  isLoading.value = true;

  try {
    const result = formValues.value.permissions.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          is_active: !item.is_active,
        };
      }

      return item;
    });

    const permissions = transformPermittionsForRest(result);

    await addUserRolePermissions({
      id: Number(roleId.value),
      permissions,
    });

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleRemove = async (id: number) => {
  isLoading.value = true;

  try {
    const result = formValues.value.permissions.filter(
      (item) => item.id !== id,
    );

    const permissions = transformPermittionsForRest(result);

    await addUserRolePermissions({
      id: Number(roleId.value),
      permissions,
    });

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleMassRemove = async () => {
  isLoading.value = true;

  try {
    const result = formValues.value.permissions.filter(
      ({ id }) => selected.value.find((item) => item.id === id) === undefined,
    );

    const permissions = transformPermittionsForRest(result);

    await addUserRolePermissions({
      id: Number(roleId.value),
      permissions,
    });

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleChangeDefault = (value: boolean) => {
  if (value === false) {
    return;
  }

  showChangeDefaultRoleDialog.value = true;
};

const handleSubmitChangeDefaultRole = async () => {
  isLoading.value = true;
  showChangeDefaultRoleDialog.value = false;

  try {
    await editUserRole(
      {
        is_default: true,
      },
      Number(roleId.value),
    );

    formValues.value.is_default = true;

    notifySuccess('Изменения успешно сохранены');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleSubmitEdit = async (payload: UserRole) => {
  isLoading.value = true;
  showEditForm.value = false;

  try {
    await editUserRole({ ...payload }, Number(roleId.value));

    notifySuccess('Изменения успешно сохранены');

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const init = () => {
  fetchData();
};

onMounted(init);
</script>
