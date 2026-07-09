import { defineStore } from 'pinia';
import { fetchMonitoring, fetchInvestment } from 'src/api/api';
import { fetchUserRoles } from 'src/api/roles/api';
import { InvestmentProject } from 'src/api/models';
import { LocalStorage } from 'quasar';
import { monitoringSort } from 'src/common/monitoring';
import { useLoadingStore } from 'src/stores/loadingStore';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { UserRole } from 'src/api/roles/models';
import { getCachedUsers } from 'src/common/getCachedUsers';

type UserInfo = {
  login: string;
  last_name: string;
  first_name: string;
  patronymic: string;
  email: string;
  work_email: string;
} | null;

interface IState {
  investmentProjectId: number;
  monitoringList: Array<string>;
  investmentList: Array<InvestmentProject>;
  rolesList: Array<UserRole>;
  isDev: boolean;
  users: Array<ResponsibleUser>;
  user: ResponsibleUser | null;
  // TODO: временно потом подумаю может отдельный стор
  filters: Record<string, unknown>;
  userInfo: UserInfo;
}

export const useMainStore = defineStore('main', {
  state: (): IState => ({
    investmentProjectId: -1,
    monitoringList: [],
    investmentList: [],
    rolesList: [],
    users: [],
    user: null,
    isDev: false,
    filters: {},
    userInfo: null,
  }),
  getters: {
    getUserInfo: (state) => state.userInfo,
    getMonitoringList: (state) => state.monitoringList,
    getFirstMonitoring: (state) => state.monitoringList?.[0] ?? '',
    getSortedMonitoringList: (state) => {
      const list = [...state.monitoringList]?.sort(monitoringSort) ?? [];
      return list ?? [];
    },
    getLatestMonitoring: (state): string => {
      const list = [...state.monitoringList]?.sort(monitoringSort) ?? [];
      return list?.[0] ?? '';
    },
    getSecondMonitoring: (state) => state.monitoringList?.[1] ?? '',
    getInvestmentProjectName: (state) =>
      state.investmentList?.find(
        (item: InvestmentProject) => item.id === state.investmentProjectId,
      )?.name,

    getUserNamesByEmail: (state) => (emails: string[] | string) => {
      const userNames: string[] = [];

      const emailsList = Array.isArray(emails) ? emails : [emails];

      emailsList.forEach((email) => {
        const user = state.users?.find(
          (item: ResponsibleUser) => item.work_email === email,
        );

        if (user?.last_name) {
          userNames.push(
            `${user.last_name} ${user.first_name} ${user.patronymic} (${user.work_email})`,
          );
        } else {
          userNames.push(email);
        }
      });

      return userNames.length > 1 ? userNames.join(', ') : `${userNames[0]}`;
    },

    getUsersByEmail:
      (state) =>
      (emails: string[] | string): ResponsibleUser[] => {
        const userList: ResponsibleUser[] = [];

        const emailsList = Array.isArray(emails) ? emails : [emails];

        emailsList.forEach((email) => {
          const user = state.users?.find(
            (item: ResponsibleUser) => item.work_email === email,
          );
          if (user) {
            userList.push(user);
          }
        });

        return userList;
      },

    hostnameDev: () => 'dev-serafima.dl.irkutskoil.ru',
    hostnameProd: () => 'serafima.dl.irkutskoil.ru',
  },
  actions: {
    setUserInfo(userInfo: UserInfo) {
      this.userInfo = userInfo;
    },

    setInvestmentProjectId(id?: number) {
      const mirninskyID = 1;
      const projectId =
        id ??
        (LocalStorage.getItem('investmentProjectId') as number) ??
        mirninskyID;
      this.investmentProjectId = projectId;
      LocalStorage.set('investmentProjectId', projectId);
    },

    async loadMonitoringList() {
      const loadingStore = useLoadingStore();
      if (this.monitoringList.length || loadingStore.check('monitoring')) {
        return;
      }
      try {
        loadingStore.startLoading('monitoring');
        const response = await fetchMonitoring();
        this.monitoringList = response.monitoring_versions;
      } catch (error) {
        console.error(error);
      } finally {
        loadingStore.stopLoading('monitoring');
      }

      if (!this.monitoringList.length) {
        throw new Error('Не удалось загрузить список мониторингов');
      }
    },

    async loadInvestmentList() {
      const loadingStore = useLoadingStore();
      if (this.investmentList.length || loadingStore.check('investment')) {
        return;
      }
      try {
        loadingStore.startLoading('investment');
        const response = await fetchInvestment();
        this.investmentList = response.investment_projects;
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      } finally {
        loadingStore.stopLoading('investment');
      }
    },

    async loadRolesList() {
      const loadingStore = useLoadingStore();

      if (this.rolesList.length || loadingStore.check('roles')) {
        return;
      }
      try {
        loadingStore.startLoading('roles');

        const { roles } = await fetchUserRoles();

        this.rolesList = roles || [];
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      } finally {
        loadingStore.stopLoading('roles');
      }
    },

    setIsDev() {
      this.$state.isDev = true;
    },

    async loadResponsibleUsers() {
      const loadingStore = useLoadingStore();
      if (this.users.length || loadingStore.check('users')) {
        return;
      }
      try {
        loadingStore.startLoading('users');
        const responsibleUsers = (await getCachedUsers()) ?? [];

        this.users = responsibleUsers;
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      } finally {
        loadingStore.stopLoading('users');
      }
    },
  },
});
