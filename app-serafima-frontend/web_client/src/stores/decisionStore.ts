import { defineStore } from 'pinia';

import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { IDecision } from 'src/api/decisions/models';

interface IState {
  decisions: {
    list: Array<IDecision>;
    isLoaded: boolean;
  };
  responsibleUsers: {
    list: Array<ResponsibleUser>;
    isLoaded: boolean;
  };
}

export const useDecisionStore = defineStore('decision', {
  state: (): IState => ({
    decisions: {
      list: [],
      isLoaded: false,
    },
    responsibleUsers: {
      list: [],
      isLoaded: false,
    },
  }),
  getters: {
    decisionsList: (state) => state.decisions.list,
    isDecisionsLoaded: (state) => state.decisions.isLoaded,
    responsibleUsersList: (state) => state.responsibleUsers.list,
    isResponsibleUsersLoaded: (state) => state.responsibleUsers.isLoaded,
  },
  actions: {
    updateDecisionById(id: number, payload: Partial<IDecision>) {
      this.decisions.list = this.decisions.list.map((item) => {
        if (item.id !== id) {
          return item;
        }

        return {
          ...item,
          ...payload,
        };
      });
    },
    setDecisionsList(payload: IDecision[]) {
      this.decisions.list = payload;
    },
    unshiftDecisionsList(payload: IDecision) {
      this.decisions.list.unshift(payload);
    },
    deleteDecisionById(id: number) {
      this.decisions.list = this.decisions.list.filter(
        (item) => item.id !== id,
      );
    },
    setDecisionsLoaded(value: boolean) {
      this.decisions.isLoaded = value;
    },
    setResponsibleUsersList(payload: ResponsibleUser[]) {
      this.responsibleUsers.list = payload;
    },
    setResponsibleUsersLoaded(value: boolean) {
      this.responsibleUsers.isLoaded = value;
    },
  },
});
