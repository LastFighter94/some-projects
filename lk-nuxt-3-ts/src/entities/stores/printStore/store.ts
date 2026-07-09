import { defineStore } from 'pinia';
import type { IPrintState } from '~/entities/stores/printStore/store-model';

export const usePrintStore = defineStore('printStore', {
  state: (): IPrintState => ({
    type: null,
    subscription: null,
    client: null,
    act: null,
    contract: null,
    company: null,
  }),

  getters: {
    isActSigned: (state) =>
      !!state.act?.clientSignature || !!state.act?.clientSignedDate,
  },

  actions: {
    setData(data: Partial<IPrintState>) {
      const {
        type = null,
        subscription = null,
        client = null,
        act = null,
        contract = null,
        company = null,
      } = data;

      this.type = type;
      this.subscription = subscription;
      this.client = client;
      this.act = act;
      this.contract = contract;
      this.company = company;
    },

    removeData() {
      this.type = null;
      this.subscription = null;
      this.client = null;
      this.act = null;
      this.contract = null;
      this.company = null;
    },
  },

  persist: true,
});
