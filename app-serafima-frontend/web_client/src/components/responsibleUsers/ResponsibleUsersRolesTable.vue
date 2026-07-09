<template>
  <q-dialog :model-value="true" persistent>
    <q-card class="q-pa-md">
      <q-card-section>
        <q-table
          row-key="id"
          class="custom-roles-table"
          separator="cell"
          hide-bottom
          flat
          bordered
          :rows="rows"
          :columns="columns"
          :pagination="{ rowsPerPage: 100 }"
        >
          <template #body-cell-actions="props">
            <q-td :props="props" @click.stop>
              <q-btn
                icon="edit"
                flat
                dense
                size="sm"
                color="secondary"
                class="q-mr-sm"
                @click="onEditRow(props.row)"
              />
              <q-btn
                icon="delete_outline"
                flat
                dense
                size="sm"
                color="negative"
                @click="handleDeleteInvestmentProject(props.row)"
              />
            </q-td>
          </template>
        </q-table>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn
          unelevated
          no-caps
          label="Добавить"
          color="accent"
          class="q-mr-sm"
          @click="onAddRow"
        />
        <q-btn
          unelevated
          no-caps
          color="secondary"
          label="Закрыть"
          :loading="isLoading"
          @click="emit('close')"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>

  <ResponsibleUsersFormAddRole
    v-if="isShowAddForm"
    v-model="isShowAddForm"
    :user="user"
    :id="investId"
    :rolesDict="rolesDict"
    :investmentListDict="investmentListDict"
    @close="isShowAddForm = false"
    @update="updateThisUser"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getColumn, getColumnAction } from 'src/common/tablesHelper';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { UserRole } from 'src/api/roles/models';
import { useNotify } from 'src/composables/useNotify';
import {
  // addInvestmentProject,
  deleteInvestmentProject,
  // addRoleToResponsibleUser,
  deleteRoleFromResponsibleUser,
  fetchResponsibleUserDataById,
} from 'src/api/responsibleUsers/api';
import { InvestmentProject } from 'src/api/models';

type TGroupedData = {
  projectName: string;
  id: number;
  roles: Array<UserRole>;
};

const emit = defineEmits(['edit', 'close', 'add', 'delete', 'update:user']);

const props = defineProps<{
  user: ResponsibleUser;
  rolesDict: UserRole[];
  investmentListDict: InvestmentProject[];
}>();

const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);

const isShowAddForm = ref(false);

const investId = ref<number | null>(null);

function getGropedData(data: ResponsibleUser['users_roles']) {
  const groupedByProject = data?.reduce(
    (result, item) => {
      const projectName = item.investment_project.name;

      if (!result[projectName]) {
        result[projectName] = {
          projectName,
          id: item.investment_project.id,
          roles: [],
        };
      }

      result[projectName].roles.push(item.role as UserRole);

      return result;
    },
    {} as Record<string, TGroupedData>,
  );

  return groupedByProject ? Object.values(groupedByProject) : [];
}

const rowsData = computed(() => getGropedData(props.user.users_roles ?? []));
const rows = computed(() =>
  rowsData.value.map((item) => ({
    ...item,
    roleNames: item.roles.map((role) => role.name).join(', '),
  })),
);

const columns = [
  getColumn('projectName', { label: 'Инвестпроект' }),
  getColumn('roleNames', { label: 'Роли' }),
  getColumnAction('actions', { label: 'Действия' }),
];

function onEditRow(row: TGroupedData) {
  investId.value = row.id;
  isShowAddForm.value = true;
}

function onAddRow() {
  investId.value = null;
  isShowAddForm.value = true;
}

async function updateThisUser() {
  if (!props.user.id) return;
  isLoading.value = true;
  try {
    const response = await fetchResponsibleUserDataById(props.user.id);
    emit('update:user', response);
  } finally {
    isLoading.value = false;
  }
}

async function handleDeleteInvestmentProject(row: TGroupedData): Promise<void> {
  isLoading.value = true;

  try {
    const userId = props.user.id;
    const { roles } = row;
    const projectId = row.id;

    const promises = roles.map((role) =>
      deleteRoleFromResponsibleUser({
        userId: Number(userId),
        roleId: Number(role.id),
        investmentProjectId: Number(row.id),
      }),
    );

    await Promise.all(promises);

    await deleteInvestmentProject({
      user_id: Number(userId),
      projects_id: [projectId],
    });

    await updateThisUser();
    notifySuccess('Инвестиционный проект успешно удалён');
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
}
</script>

<style lang="scss">
.custom-roles-table {
  max-height: 70vh;

  thead {
    position: sticky;
    top: 0;
    z-index: 1;
    background-color: $bg;
  }

  thead tr {
    height: 40px !important;
  }

  tbody tr:nth-child(odd) {
    background-color: $ternary;
  }
}
</style>
