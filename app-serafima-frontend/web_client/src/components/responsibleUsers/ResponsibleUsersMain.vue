<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!error">
      <ResponsibleUsersTable
        v-if="!isLoading"
        :dataRawResponsibleUsers="responsibleUsers"
        :loading="isLoading"
        @select="onSelect"
        @open-roles-table="onOpenRolesTable"
      >
        <template #actions>
          <q-btn
            noCaps
            unelevated
            color="accent"
            label="Создать"
            @click="isShowUserCreateForm = true"
          ></q-btn>
        </template>
      </ResponsibleUsersTable>
      <GridLoader v-if="isLoading" />
    </template>
    <ErrorData v-if="error" :error="error" />
  </div>

  <!--   MODAL - USER CRUD STATE -->
  <ResponsibleUsersForm
    v-if="!error"
    v-model="isShowResponsibleUserForm"
    :rolesDict="rolesDict"
    :positionsDict="positionsDict"
    :investmentListDict="investmentListDict"
    :formState="formState"
    :currentUserInfo="currentUserInfo"
    @create="handleCreateResponsibleUser"
    @edit="handleEditResponsibleUser"
  />

  <UserCreateForm
    v-if="isShowUserCreateForm"
    v-model="isShowUserCreateForm"
    :item="currentUser"
    @create="handlerUserCreate"
    @update="handlerUserUpdate"
    @close="currentUser = null"
  />

  <!--   MODAL - USER HISTORY -->
  <ResponsibleUsersHistory
    v-if="!error"
    v-model="isShowResponsibleUserHistory"
    :assignment_history="assignmentHistory"
  />

  <!--  -->
  <ResponsibleUsersRolesTable
    v-if="isShowUsersRolesTable"
    :user="currentUserInfo"
    :rolesDict="rolesDict"
    :investmentListDict="investmentListDict"
    @close="isShowUsersRolesTable = false"
    @update:user="replaceCurrentUser"
  />
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  createResponsibleUser,
  deleteResponsibleUser,
  editResponsibleUser,
  fetchResponsibleUsersData,
  fetchResponsibleUserDataById,
  addInvestmentProject,
  addPositionToResponsibleUser,
  deletePositionFromResponsibleUser,
  getHistoryOfResponsibleUsersData,
  updateUser,
  createUser,
} from 'src/api/responsibleUsers/api';
import {
  HistoryEvent,
  ResponsibleUser,
  User,
  UserBody,
} from 'src/api/responsibleUsers/models';
import { useNotify } from 'src/composables/useNotify';
import { fetchUserRoles } from 'src/api/roles/api';
import { fetchUserPositions } from 'src/api/positions/api';
import { UserRole } from 'src/api/roles/models';
import { UserPosition } from 'src/api/positions/models';
import { InvestmentProject } from 'src/api/models';
import { useStore } from 'src/stores/useStore';
import { actions, responsibleUsersActionForm } from './models';

const { mainStore } = useStore();

const formState = ref<responsibleUsersActionForm>('edit');

const isLoading = ref(true);
const error = ref<null | unknown>(null);
const currentUserId = ref(0);
const currentUserInfo = ref<ResponsibleUser>({
  login: '',
  work_email: '',
  email: '',
  first_name: '',
  last_name: '',
  patronymic: '',
  sub: '',
  id: 0,
});

const currentUser = ref<User | null>(null);

const isShowUserCreateForm = ref(false);

const rolesDict = ref<UserRole[]>([]);
const positionsDict = ref<UserPosition[]>([]);
const investmentListDict = ref<InvestmentProject[]>([]);

const assignmentHistory = ref<HistoryEvent[]>([]);

const responsibleUsers = ref<Array<ResponsibleUser>>([]);
const isShowResponsibleUserHistory = ref(false);
const isShowResponsibleUserForm = ref(false);
const isShowUsersRolesTable = ref(false);

const { notifyError, notifySuccess } = useNotify();

async function fetchData() {
  try {
    isLoading.value = true;
    const responseUsers = await fetchResponsibleUsersData();
    responsibleUsers.value = responseUsers?.users ?? [];

    responsibleUsers.value.forEach((i) => {
      i.fio = `${i.last_name} ${i.first_name} ${i.patronymic}`;
    });

    const responseRoles = await fetchUserRoles();
    rolesDict.value = responseRoles?.roles ?? [];

    const responsePositions = await fetchUserPositions();
    positionsDict.value = responsePositions?.positions ?? [];

    await mainStore.loadInvestmentList();
    investmentListDict.value = mainStore.investmentList;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

async function onSelect(responsibleUser: ResponsibleUser, action: string) {
  if (action === actions.edit) {
    formState.value = 'edit';
  }

  if (action === actions.showUserHistory) {
    if (responsibleUser.id) {
      const getUserHistoryResponse = await getHistoryOfResponsibleUsersData(
        responsibleUser.id,
      );

      if (getUserHistoryResponse.assignment_history !== undefined) {
        assignmentHistory.value = getUserHistoryResponse.assignment_history;

        if (mainStore.isDev) {
          console.log(assignmentHistory.value);
        }
      }
    }

    isShowResponsibleUserHistory.value = true;
  }

  if (action === actions.open) {
    formState.value = 'open';
  }

  if (action === actions.open || action === actions.edit) {
    isShowResponsibleUserForm.value = true;

    if (responsibleUser.id) {
      currentUserInfo.value = await fetchResponsibleUserDataById(
        responsibleUser.id,
      );
      currentUserId.value = responsibleUser.id;
    }
  }

  if (action === actions.editUser && responsibleUser.id) {
    currentUser.value = responsibleUser as User;
    isShowUserCreateForm.value = true;
  }

  if (action === actions.delete) {
    if (responsibleUser.id) {
      await deleteResponsibleUser(responsibleUser.id);
      await fetchData();
    }
  }
}

function replaceCurrentUser(user: User) {
  responsibleUsers.value = responsibleUsers.value.map((u) => {
    if (u.id === user.id) {
      return user;
    }
    return u;
  });
  currentUserInfo.value = user;
}

function onOpenRolesTable(responsibleUser: ResponsibleUser) {
  currentUserInfo.value = responsibleUser;
  isShowUsersRolesTable.value = true;
}

async function handlerUserUpdate(id: number, body: UserBody) {
  try {
    await updateUser(id, body);
    notifySuccess('Пользователь изменен');
  } catch (err) {
    notifyError(err, 'Ошибка изменения данных');
  }
  isShowUserCreateForm.value = false;

  await fetchData();
}

async function handlerUserCreate(body: UserBody) {
  try {
    await createUser(body);
    notifySuccess('Пользователь создан');
  } catch (err) {
    notifyError(err, 'Пользователь не создан');
  }

  isShowUserCreateForm.value = false;

  await fetchData();
}

async function handleCreateResponsibleUser(data: ResponsibleUser) {
  try {
    const responsibleUser = await createResponsibleUser(data);

    if (responsibleUser.id !== undefined && data.investProjectsIds) {
      await addInvestmentProject({
        user_id: responsibleUser.id,
        projects_id: data.investProjectsIds,
      });
    }

    if (responsibleUser.id !== undefined && data.positionId) {
      const userIdNotUndefinedForTs = responsibleUser.id;

      await addPositionToResponsibleUser({
        user_id: userIdNotUndefinedForTs,
        position_id: data.positionId,
      });
    }

    await fetchData();
    notifySuccess('Ответственный пользователь создан');
  } catch (err) {
    console.log(err);
    console.log(data);
    notifyError(err, 'Ответственный пользователь не создан');
  }
}

async function handleEditResponsibleUser(data: ResponsibleUser) {
  try {
    await editResponsibleUser(data, currentUserId.value);

    // positions
    if (
      data.positionId &&
      data.positionIdBeforeEdit &&
      data.positionId !== data.positionIdBeforeEdit
    ) {
      await deletePositionFromResponsibleUser(
        currentUserId.value,
        data.positionIdBeforeEdit,
      );

      // сейчас на backend - мы только одну позицию можем добавить пользователю
      await addPositionToResponsibleUser({
        user_id: currentUserId.value,
        position_id: data.positionId,
      });
    }

    await fetchData();
    notifySuccess('Ответственный пользователь отредактирован');
  } catch (err) {
    console.log(err);
    console.log(data);
    notifyError(err, 'Ответственный пользователь не отредактирован');
  }
}

onMounted(async () => {
  await fetchData();
});
</script>

<style scoped lang="scss">
.q-dialog__inner--minimized > div {
  max-height: 100vh;
}

.q-dialog__inner--minimized {
  padding: 0;
}
</style>
