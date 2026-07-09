import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import {
  fetchCurrentUser,
  fetchUserInvestmentProjects,
  fetchUserInvestmentProjectsPermissions,
} from 'src/api/user/api';
import { useLoadingStore } from 'src/stores/loadingStore';
import { useMainStore } from 'src/stores/mainStore';
import { UserInvestmentPermission } from 'src/api/user/models';
import { getRefreshToken, getOrWaitAccessToken } from 'src/api/auth';

const mainStore = useMainStore();

export const useUserStore = defineStore('user', () => {
  const user = ref<ResponsibleUser | null>(null);
  const userInvestmentIds = ref<Array<number>>([]);
  const permissionsInvestment = ref<Array<UserInvestmentPermission>>([]);

  const permissionsArray = computed(() =>
    permissionsInvestment.value.map((item) => item.codename),
  );

  async function loadPermissions(investId: number) {
    const loadingStore = useLoadingStore();
    if (!user.value?.id || loadingStore.check('permissions')) {
      return;
    }
    try {
      loadingStore.startLoading('permissions');
      const response = await fetchUserInvestmentProjectsPermissions(
        user.value.id,
        investId,
      );
      permissionsInvestment.value = response.items;
    } catch (error) {
      permissionsInvestment.value = [];
      if (error instanceof Error) {
        throw error;
      }
    } finally {
      loadingStore.stopLoading('permissions');
    }
  }

  async function loadCurrentUsers() {
    const loadingStore = useLoadingStore();
    if (user.value || loadingStore.check('user')) {
      return;
    }
    try {
      loadingStore.startLoading('user');
      user.value = await fetchCurrentUser();
      if (user.value?.id) {
        const response = await fetchUserInvestmentProjects(user.value.id);
        userInvestmentIds.value = response.investment_projects_ids;

        if (mainStore.investmentProjectId > 0) {
          await loadPermissions(mainStore.investmentProjectId);
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
    } finally {
      loadingStore.stopLoading('user');
    }
  }

  function hasPermission(permission?: string | null) {
    if (!permission) {
      return false;
    }

    return permissionsArray.value.includes(permission);
  }

  async function refreshUserTokens() {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      return false;
    }

    const accessToken = await getOrWaitAccessToken();
    if (!accessToken) {
      return false;
    }

    return refreshToken && accessToken;
  }

  watch(
    () => mainStore.investmentProjectId,
    async (value) => {
      if (value) {
        await loadPermissions(value);
      }
    },
  );

  return {
    user,
    userInvestmentIds,
    permissionsInvestment,
    permissionsArray,
    hasPermission,
    loadCurrentUsers,
    loadPermissions,
    refreshUserTokens,
  };
});
