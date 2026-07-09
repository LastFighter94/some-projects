import { defineStore } from 'pinia';
import { DashboardSchema, DashboardMeta } from 'src/modules/dashboard/types';

interface IState {
  key: string | null;
  tab: string | null;
  editDashboard: DashboardSchema;
  savedDashboard: DashboardSchema;
  meta: DashboardMeta | null;
  isModify: boolean;
  nameCreateMsgPanel: string | null;
  refreshNews: number;
  addDecisionPanelOpened: boolean;
}

export const useDashboardStore = defineStore('dashboard', {
  state: (): IState => ({
    key: null,
    tab: null,
    editDashboard: [],
    savedDashboard: [],
    meta: null,
    isModify: false,
    nameCreateMsgPanel: null,
    refreshNews: 0,
    addDecisionPanelOpened: false,
  }),
  getters: {},
  actions: {
    openDecisionPanel() {
      this.addDecisionPanelOpened = true;
    },
    closeDecisionPanel() {
      this.addDecisionPanelOpened = false;
    },
  },
});
