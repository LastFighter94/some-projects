import {
  type IGlobalState,
  type StateNewSubscription,
} from '~/entities/stores/globStore/store-model.ts';
import type { UserInfo } from '~/entities/user/model';
import { routerName } from '~/router/model.ts';
import {
  type CatalogDictResponse,
  type Price,
  type CityObj,
} from '~/entities/dictionary/model';

export const useGlobalStore = defineStore('globalStore', {
  state: (): IGlobalState => ({
    bonusCount: 0,
    isLogoutModalOpen: 0,
    token: '',
    currentCity: null,
    currentDevice: null,
    catalog: null,
    subscriptionsCount: null,
    appVersion: '0.0.0',
    client: null,
    clientID: null,
    version: null,
    type: null,
    roistat: null,
    errorMessage: [],
    cities: [],
    newSubscription: null,
    hasRedirected: false,
  }),
  getters: {
    getBonusCount: (state) => state.bonusCount,
    getIsLogoutModalOpen: (state) => state.isLogoutModalOpen,
    getTokenValue: (state) => state.token,
    getClientId: (state) => state.clientID,
    getCurrentDevice: (state) => state.currentDevice,
    getClient: (state): UserInfo | null => state.client,
    getCatalog: (state): CatalogDictResponse | null => state.catalog,
    getNewSubscription: (state): StateNewSubscription | null =>
      state.newSubscription,
    getPeriodByNewSubscriptionGadgetPrice:
      (state) =>
      (priceInfo: Price | undefined): string => {
        const { newSubscription } = state;

        if (!newSubscription || !priceInfo) {
          return '';
        }

        if (newSubscription.monthTarif) {
          return 'месяц';
        }

        if (
          !newSubscription.monthTarif &&
          !priceInfo.weekTarif &&
          newSubscription.period !== 7
        ) {
          return 'день';
        }

        if (!newSubscription.monthTarif && priceInfo.weekTarif) {
          return 'неделя';
        }

        if (newSubscription.period === 7 && !newSubscription.monthTarif) {
          return 'неделя';
        }

        return '';
      },
    getSubscriptionsCount: (state): number => state.subscriptionsCount,
    getCurrentCity: (state): CityObj | undefined => {
      return state.catalog?.cities.find((el) => el.id === state.client?.city);
    },
    getHasRedirected: (state): Boolean => state.hasRedirected,
  },
  actions: {
    setBonusCount(value: number) {
      this.bonusCount = value;
    },
    setHasRedirected(value: boolean) {
      this.hasRedirected = value;
    },
    setUpdateLogoutState() {
      this.isLogoutModalOpen += 1;
    },
    setCities(data: any[]) {
      this.cities = data;
    },
    setClientID(value: number) {
      this.clientID = value;
    },
    setTokenValue(token: string) {
      this.token = `Bearer ${token}`;
    },
    setAppVersion(value: string) {
      this.appVersion = value;
    },
    setClient(value: UserInfo) {
      this.client = value;
    },
    logout() {
      this.token = '';
      this.client = null;
      this.clientID = null;
      this.type = null;
      this.catalog = null;
      this.version = null;
      this.currentCity = null;
      this.currentDevice = null;
      this.subscriptionsCount = null;
      this.newSubscription = null;
      this.roistat = null;
      this.errorMessage = [];

      window.localStorage.clear();
      navigateTo({ name: routerName.HOME });
    },
    setCurrentDevice(value: number | string) {
      // setCurrentDevice(value: number) {
      this.currentDevice = value;
    },
    setClientBonus(bonus: any) {
      if (this.client) this.client.bonus = bonus;
    },
    setVersion(version: string) {
      this.version = version;
    },
    setCatalog(data: CatalogDictResponse | null) {
      this.catalog = data;
    },
    setSubscriptionsCount(count: number) {
      this.subscriptionsCount = count;
    },
    setNewSubscription(data: any) {
      this.newSubscription = data;
    },
    setGender(value: any) {
      if (this.client) this.client.gender = value;
    },
    setCitizenship(value: any) {
      if (this.client) this.client.citizenship = value;
    },
    setCommunication(value: any) {
      if (this.client) this.client.communication = value;
    },
    setFirst(value: string) {
      if (this.client) this.client.firstName = value;
    },
    setLast(value: string) {
      if (this.client) this.client.lastName = value;
    },
    setPatronymic(value: string) {
      if (this.client) this.client.patronymic = value;
    },
    setEmail(value: string) {
      if (this.client) this.client.email = value;
    },
    setBirthdate(value: string) {
      if (this.client) this.client.birthdate = value;
    },
    setRoiStat(value: any) {
      this.roistat = value;
    },
    setErrorMessage(value: any) {
      this.errorMessage = value;
    },

    // FIX OF PREVIOUS VERSION то что в примечаниях - избыточно - в прошлом ЛК не было refactor этой часть
    // setNewInsurance(value: any) {
    //   if (this.newSubscription) this.newSubscription.insurance = value;
    // },
    // setNewExtras(value: any) {
    //   if (this.newSubscription) this.newSubscription.extras = value;
    // },
    // setNewDelivery(value: any) {
    //   if (this.newSubscription) this.newSubscription.delivery = value;
    // },

    setNewOffice(value: any) {
      if (this.newSubscription) this.newSubscription.office = value;
    },
  },
  persist: true,
});
