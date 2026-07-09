import { defineStore } from 'pinia';

interface IState {
  showRootMenu: boolean;
  dashboardUploadDataFunction: string | null;
}

export const useUIStore = defineStore('UI', {
  state: (): IState => ({
    showRootMenu: false,
    dashboardUploadDataFunction: null,
  }),
  getters: {},
  actions: {},
});
