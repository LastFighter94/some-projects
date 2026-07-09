<template>
  <q-dialog v-model:model-value="showPrimaryModal">
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div class="text-h5">
          <template v-if="formState === actions.open">
            Чтение ответственного пользователя
          </template>

          <template v-if="formState === actions.create">
            Создание ответственного пользователя
          </template>

          <template v-if="formState === actions.edit">
            Редактирование ответственного пользователя
          </template>
        </div>
      </q-card-section>
      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-md">
          <q-input
            v-model="form.login"
            outlined
            color="accent"
            label="Login"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите login']"
          />
          <q-select
            v-model="form.investProjectsIds"
            :options="userInvestmentsListOptions"
            :disable="
              formState === actions.open ||
              formState === actions.create ||
              isInvestmentProjectLoading === true
            "
            :rules="[(val) => !!val || 'Выберите инвестиционный проект']"
            label="Инвестиционный проект"
            color="accent"
            hide-dropdown-icon
            multiple
            emit-value
            map-options
            outlined
            lazy-rules
            use-chips
            readonly
            :loading="isInvestmentProjectLoading === true"
          >
            <template v-slot:append>
              <q-btn
                v-if="
                  formState === actions.edit &&
                  isInvestmentProjectLoading === false
                "
                icon="add"
                round
                flat
                @click="setInvestmentProjectRoles('add')"
              />
            </template>

            <template v-slot:selected-item="scope">
              <div class="custom-chip row items-center">
                <span class="">{{ scope.opt.label }}</span>

                <q-icon
                  name="edit"
                  size="xs"
                  class="q-ml-xs cursor-pointer"
                  @click="editInvestmentProjectRoles(scope.opt)"
                />
                <q-icon
                  name="delete"
                  size="xs"
                  class="q-ml-xs cursor-pointer"
                  @click="handleDeleteInvestmentProject(scope.index, scope.opt)"
                />
              </div>
            </template>
          </q-select>

          <q-input
            v-model="form.email"
            outlined
            color="accent"
            label="Email"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите email']"
          />

          <q-input
            v-model="form.work_email"
            outlined
            color="accent"
            label="Work Email"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите work email']"
          />

          <q-input
            v-model="form.first_name"
            outlined
            color="accent"
            label="Имя"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите имя']"
          />

          <q-input
            v-model="form.last_name"
            outlined
            color="accent"
            label="Фамилия"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите фамилию']"
          />

          <q-input
            v-model="form.patronymic"
            outlined
            color="accent"
            label="Отчество"
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => (val && val.length > 0) || 'Введите отчество']"
          />

          <q-select
            v-model="form.positionId"
            :options="userPositionsOptions"
            label="Выберите пользовательские должности"
            emit-value
            map-options
            outlined
            lazy-rules
            :disable="formState === actions.open"
            :rules="[(val) => !!val || 'Выберите пользовательские должности']"
            color="accent"
          />

          <div class="q-mt-md flex justify-between">
            <q-btn type="submit" label="Записать" color="accent" />
            <q-btn v-close-popup label="Закрыть" color="secondary" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>

  <q-dialog v-model:model-value="showSecondaryModal" position="right">
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div class="text-h5" v-if="secondaryModalState === 'add'">
          Выберите роли пользователя для инвест-проекта
        </div>
        <div class="text-h5" v-if="secondaryModalState === 'edit'">
          Отредактируйте роли пользователя для инвест-проекта
        </div>
      </q-card-section>
      <q-card-section>
        <q-select
          v-model="investProjectForRolesId"
          :options="
            secondaryModalState === 'add'
              ? userInvestmentsListOptionsLeft
              : userInvestmentsListOptions
          "
          label="Инвестиционный проект"
          emit-value
          map-options
          multiple
          outlined
          lazy-rules
          :disable="secondaryModalState === 'edit'"
          :rules="[(val) => !!val || 'Выберите инвестиционный проект']"
          color="accent"
          use-chips
          class="q-mb-sm"
        />

        <q-btn
          v-if="secondaryModalState === 'add'"
          style="width: 150px"
          class="q-mb-lg"
          label="Выбрать все"
          color="accent"
          @click="chooseAll"
        />

        <q-select
          v-model="rolesIdsForInvestProject"
          :options="userRolesOptions"
          label="Выберите пользовательские роли для инвестпроекта"
          multiple
          emit-value
          map-options
          outlined
          lazy-rules
          :disable="formState === actions.open"
          :rules="[(val) => !!val || 'Выберите пользовательские роли']"
          color="accent"
        />
      </q-card-section>
      <div class="q-mt-md flex justify-between">
        <q-btn
          :disabled="isRoleEditLoading === true"
          :loading="isRoleEditLoading === true"
          label="Записать"
          color="accent"
          @click="assignRoleToProject"
        />
        <q-btn label="Закрыть" color="secondary" @click="closeSecondaryModal" />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { v4 as uuidv4 } from 'uuid';
import {
  addInvestmentProject,
  deleteInvestmentProject,
  addRoleToResponsibleUser,
  deleteRoleFromResponsibleUser,
} from 'src/api/responsibleUsers/api';
import {
  actions,
  responsibleUsersActionForm,
} from 'components/responsibleUsers/models';
import { UserRole, EditUserRole } from 'src/api/roles/models';
import { InvestmentProject } from 'src/api/models';
import { UserPosition } from 'src/api/positions/models';
import { useNotify } from 'src/composables/useNotify';

type UserInvestmentProjects = { [key: number]: number[] };

const emit = defineEmits([actions.create, actions.edit, 'update:model-value']);

const props = defineProps<{
  modelValue: boolean;
  formState: responsibleUsersActionForm;
  currentUserInfo: ResponsibleUser | null;
  rolesDict: UserRole[];
  positionsDict: UserPosition[];
  investmentListDict: InvestmentProject[];
}>();

const { notifyError, notifySuccess } = useNotify();

const form = ref<ResponsibleUser>({
  login: 'Логин',
  work_email: 'Рабочий email',
  email: 'email@test.ru',
  first_name: 'Имя',
  last_name: 'Фамилия',
  patronymic: 'Отчество',
  sub: '',
  investment_projects: [],
  investProjectsIds: [],
  positions: [],
  positionId: 0,
  positionIdBeforeEdit: 0,
});

const showSecondaryModal = ref<boolean>(false);
const investProjectForRolesId = ref<number[]>([]);
const rolesIdsForInvestProject = ref<number[]>([]);
const userInvestmentProjects = ref<UserInvestmentProjects>([]);
const secondaryModalState = ref<'add' | 'edit' | ''>('');
const userInvestmentsListOptions = ref<{ label: string; value: number }[]>([]);
const userPositionsOptions = ref<{ label: string; value: number }[]>([]);
const userRolesOptions = ref<{ label: string; value: number }[]>([]);
const isInvestmentProjectLoading = ref(false);
const isRoleEditLoading = ref(false);

const showPrimaryModal = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

function setInvestmentProjectRoles(status: 'add' | 'edit'): void {
  secondaryModalState.value = status;
  showSecondaryModal.value = true;
}

function editInvestmentProjectRoles(options: {
  label: string;
  value: number;
}): void {
  const id = options.value;
  const roles = userInvestmentProjects.value[id];

  investProjectForRolesId.value = [id];
  rolesIdsForInvestProject.value = roles ? [...roles] : [];

  setInvestmentProjectRoles('edit');
}

async function handleDeleteInvestmentProject(
  index: number,
  options: { label: string; value: number },
): Promise<void> {
  isInvestmentProjectLoading.value = true;

  try {
    const projectId = options.value;
    const userId = props.currentUserInfo?.id;
    const roles = userInvestmentProjects.value[projectId];

    const promises = roles.map((roleId) =>
      deleteRoleFromResponsibleUser({
        userId: Number(userId),
        roleId: Number(roleId),
        investmentProjectId: Number(projectId),
      }),
    );

    await Promise.all(promises);

    await deleteInvestmentProject({
      user_id: Number(userId),
      projects_id: [projectId],
    });

    notifySuccess('Инвестиционный проект успешно удалён');

    if (form.value.investProjectsIds) {
      form.value.investProjectsIds.splice(index, 1);
    }
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isInvestmentProjectLoading.value = false;
  }
}

function closeSecondaryModal() {
  showSecondaryModal.value = false;
  investProjectForRolesId.value = [];
  rolesIdsForInvestProject.value = [];
  secondaryModalState.value = '';
}

function fillFormWithData(value: ResponsibleUser) {
  form.value = value;

  userInvestmentProjects.value = form.value.users_roles
    ? form.value.users_roles.reduce(
        (accum: UserInvestmentProjects, item: EditUserRole) => {
          const projectId = item.investment_project.id;

          if (accum[projectId]) {
            return {
              ...accum,
              [projectId]: [...accum[projectId], item.role.id],
            };
          }
          return {
            ...accum,
            [projectId]: [item.role.id],
          };
        },
        {},
      )
    : [];

  form.value.investProjectsIds = Object.keys(userInvestmentProjects.value).map(
    (id) => Number(id),
  );

  const positionId =
    form.value.positions && form.value.positions[0]
      ? form.value.positions[0].id
      : undefined;

  form.value.positionId = positionId;
  form.value.positionIdBeforeEdit = positionId;
}

const userInvestmentsListOptionsLeft = computed(() => {
  // По умолчанию используем пустой массив, если investProjectsIds не определён
  const investProjectsIdsSelected = form.value.investProjectsIds || [];

  return userInvestmentsListOptions.value.filter(
    (i) => !investProjectsIdsSelected.includes(i.value),
  );
});

function chooseAll() {
  userInvestmentsListOptionsLeft.value.forEach((i) => {
    investProjectForRolesId.value.push(i.value);
  });
}

function fillFormOptionsWithValues() {
  userInvestmentsListOptions.value = [];
  userPositionsOptions.value = [];
  userRolesOptions.value = [];

  props.investmentListDict.forEach((i) => {
    userInvestmentsListOptions.value.push({
      label: i.name,
      value: i.id,
    });
  });

  props.positionsDict.forEach((i) => {
    userPositionsOptions.value.push({
      label: i.name,
      value: i.id,
    });
  });

  props.rolesDict.forEach((i) => {
    userRolesOptions.value.push({
      label: i.name,
      value: i.id,
    });
  });
}

const assignRoleToProject = async () => {
  if (
    investProjectForRolesId.value.length === 0 ||
    !rolesIdsForInvestProject.value?.length
  ) {
    return;
  }

  isRoleEditLoading.value = true;

  try {
    const userId = props.currentUserInfo?.id;

    // Process each project in the array
    const projectPromises = investProjectForRolesId.value.map(
      async (projectId) => {
        const investProjectExist = userInvestmentProjects.value[projectId];

        // Check if the investment project exists
        if (investProjectExist === undefined) {
          await addInvestmentProject({
            user_id: Number(userId),
            projects_id: [projectId],
          });
        }

        // Delete all roles associated with the project
        const deletePromises = investProjectExist
          ? investProjectExist.map((roleId: number) => {
              const payload = {
                userId: Number(userId),
                roleId: Number(roleId),
                investmentProjectId: Number(projectId),
              };
              return deleteRoleFromResponsibleUser(payload);
            })
          : [];

        if (deletePromises.length > 0) {
          await Promise.all(deletePromises);
        }

        // Assign new roles to the project
        const newPromises = rolesIdsForInvestProject.value.map(
          (roleId: number) => {
            const payload = {
              user_id: Number(userId),
              role_id: Number(roleId),
              investment_project_id: Number(projectId),
            };
            return addRoleToResponsibleUser(payload);
          },
        );

        if (newPromises.length > 0) {
          await Promise.all(newPromises);
        }

        // Update the form and userInvestmentProjects
        form.value.investProjectsIds = form.value.investProjectsIds
          ? [...new Set([...form.value.investProjectsIds, projectId])]
          : [projectId];

        userInvestmentProjects.value = {
          ...userInvestmentProjects.value,
          [projectId]: [...rolesIdsForInvestProject.value],
        };
      },
    );

    await Promise.all(projectPromises);

    notifySuccess('Данные успешно сохранены');
    closeSecondaryModal();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isRoleEditLoading.value = false;
  }
};

onMounted(async () => {
  fillFormOptionsWithValues();
});

watch(
  () => props.currentUserInfo,
  (value) => {
    if (value) {
      fillFormOptionsWithValues();
      fillFormWithData(value);
    }
  },
);

function onSubmit() {
  if (props.formState === actions.create) {
    form.value.sub = uuidv4();

    emit(actions.create, form.value);
  }

  if (props.formState === actions.edit) {
    form.value.sub = uuidv4();

    emit(actions.edit, form.value);
  }

  showPrimaryModal.value = false;
}
</script>

<style scoped lang="scss">
.custom-chip {
  vertical-align: middle;
  border-radius: 16px;
  outline: 0;
  position: relative;
  max-width: 100%;
  margin: 4px;
  background: #e0e0e0;
  color: rgba(0, 0, 0, 0.87);
  font-size: 10px;
  padding: 0.5em 0.9em;
}

.custom-chip:first-child {
  margin-top: 10px;
}
</style>
