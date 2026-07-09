<template>
  <q-dialog :model-value="true" position="right">
    <q-card class="q-pa-md" style="width: 500px">
      <!-- TITLE -->
      <q-card-section class="q-pt-none">
        <div class="text-h5" v-if="state === 'add'">
          Выберите роли пользователя для инвест-проекта
        </div>
        <div class="text-h5" v-if="state === 'edit'">
          Отредактируйте роли пользователя для инвест-проекта
        </div>
      </q-card-section>

      <!-- BODY -->
      <q-card-section>
        <q-select
          v-model="investProjectId"
          label="Инвестиционный проект"
          emit-value
          map-options
          multiple
          outlined
          lazy-rules
          color="accent"
          use-chips
          class="q-mb-sm"
          :readonly="state === 'edit'"
          :rules="[(val) => !!val || 'Выберите инвестиционный проект']"
          :options="investmentsOptions"
        />

        <q-btn
          v-if="state === 'add'"
          unelevated
          no-caps
          class="q-mb-lg"
          label="Выбрать все"
          color="accent"
          @click="chooseAll"
        />

        <q-select
          v-model="rolesIds"
          :options="rolesOptions"
          label="Выберите пользовательские роли для инвестпроекта"
          multiple
          emit-value
          map-options
          outlined
          lazy-rules
          :rules="[(val) => !!val || 'Выберите пользовательские роли']"
          color="accent"
        />
      </q-card-section>

      <!-- BUTTONS -->
      <div class="q-mt-md flex justify-between">
        <q-btn
          unelevated
          no-caps
          label="Записать"
          color="accent"
          :disabled="isLoading"
          :loading="isLoading"
          @click="assignRoleToProject"
        />
        <q-btn
          unelevated
          no-caps
          label="Закрыть"
          color="secondary"
          :disabled="isLoading"
          @click="emit('close')"
        />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { UserRole } from 'src/api/roles/models';
import { InvestmentProject } from 'src/api/models';
import {
  addInvestmentProject,
  addRoleToResponsibleUser,
  deleteRoleFromResponsibleUser,
} from 'src/api/responsibleUsers/api';

const emit = defineEmits(['close', 'update']);

const props = defineProps<{
  user: ResponsibleUser | null;
  id?: number | null;
  rolesDict: UserRole[];
  investmentListDict: InvestmentProject[];
}>();

const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);

const investProjectId = ref<number[]>([]);
const rolesIds = ref<number[]>([]);

const state = computed(() => (props.id ? 'edit' : 'add'));

const investmentsOptions = computed(() =>
  props.investmentListDict?.map((i) => ({
    label: i.name,
    value: i.id,
  })),
);

const rolesOptions = computed(() =>
  props.rolesDict?.map((i) => ({
    label: i.name,
    value: i.id,
  })),
);

const userInvestmentProjects = computed<Record<number, number[]>>(() =>
  props.user?.users_roles
    ? props.user?.users_roles.reduce(
        (acc, item) => {
          const projectId = item.investment_project.id;

          if (acc[projectId]) {
            return {
              ...acc,
              [projectId]: [...acc[projectId], item.role.id],
            };
          }
          return {
            ...acc,
            [projectId]: [item.role.id],
          };
        },
        {} as Record<number, number[]>,
      )
    : [],
);

const currentProjectRoles = computed(() => {
  const roles = props.user?.users_roles?.filter(
    (item) => item.investment_project.id === investProjectId.value[0],
  );
  return roles?.map((item) => item.role.id);
});

function chooseAll() {
  investProjectId.value = [];
  investmentsOptions.value.forEach((i) => {
    investProjectId.value.push(i.value);
  });
}

async function assignRoleToProject() {
  if (
    !investProjectId.value?.length ||
    !rolesIds.value?.length ||
    !props.user?.id
  ) {
    return;
  }

  isLoading.value = true;

  try {
    const userId = props.user?.id;

    // Process each project in the array
    const projectPromises = investProjectId.value.map(async (projectId) => {
      const investProjectExist = userInvestmentProjects.value[projectId];

      // Check if the investment project exists
      if (investProjectExist === undefined) {
        try {
          await addInvestmentProject({
            user_id: Number(userId),
            projects_id: [projectId],
          });
        } catch (e) {
          console.log(e);
        }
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
      const newPromises = rolesIds.value.map((roleId: number) => {
        const payload = {
          user_id: Number(userId),
          role_id: Number(roleId),
          investment_project_id: Number(projectId),
        };
        return addRoleToResponsibleUser(payload);
      });

      if (newPromises.length > 0) {
        await Promise.all(newPromises);
      }
    });

    await Promise.all(projectPromises);

    emit('update');
    notifySuccess('Данные успешно сохранены');
    emit('close');
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
}

watch(
  () => props.id,
  (id) => {
    investProjectId.value = id ? [id] : [];
  },
  { immediate: true },
);
watch(
  currentProjectRoles,
  (rolesIdArray) => {
    const isHaveRoles = rolesIdArray && rolesIdArray?.length > 0;
    rolesIds.value = isHaveRoles ? rolesIdArray : [];
  },
  { immediate: true },
);
</script>
