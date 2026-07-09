import {
  type IRouteState,
  type IMenuItem,
} from '~/entities/stores/routeStore/store-model.ts';

export const useRouterStore = defineStore('routeStore', {
  state: (): IRouteState => ({
    menu: {
      devices: { label: 'menu.devices', icon: 'device', to: '/catalog/' },
      subscriptions: {
        label: 'menu.subscriptions',
        icon: 'subscriptions',
        to: '/subscriptions/',
      },
      payments: { label: 'menu.payments', icon: 'payments', to: '/payments/' },
      cards: {
        label: 'menu.cards',
        icon: 'payments',
        secondaryIcon: 'payment-cards',
        to: '/cards/',
      },
      personal: {
        label: 'menu.personal',
        icon: 'profile',
        secondaryIcon: 'pen',
        to: '/profile/',
      },
      // i18n needed in future
      aboutus: { label: 'menu.aboutus', icon: 'about', to: '/about/' },
      faq: { label: 'menu.faq', icon: 'faq', to: '/faq/' },
      city: { label: 'menu.city', icon: 'city', to: '#' },
      offerta: { label: 'menu.offerta', icon: '', to: '/contract/' },
      rekurrent: { label: 'menu.rekurrent', icon: '', to: '/rekurrent/' },
      privacypolicy: { label: 'menu.privacypolicy', icon: '', to: '/privacy/' },
      cookies: { label: 'menu.cookies', icon: '', to: '/cookies/' },
      bonus: {
        label: 'menu.bonus',
        icon: 'invoice',
        secondaryIcon: 'invoice',
        to: '/bonus-system/',
      },
      documents: {
        label: 'menu.dosc',
        icon: 'doc-2',
        secondaryIcon: 'doc-2',
        to: '/documents/',
      },
    },
    subscriptionsCount: 0,
    catalog: null,
    currentDevice: null,
  }),
  getters: {
    getMenu: (state) => {
      return (keys: string[]) => keys.map((key) => state.menu[key]);
    },
    getItemMenu: (state) => {
      return (toName: string, key: keyof IMenuItem = 'to') => {
        return Object.values(state.menu).find((item) =>
          item[key]?.includes(toName),
        );
      };
    },
  },
  actions: {
    async getPagePath(): Promise<string> {
      const { subscriptionsCount, catalog, currentDevice } = this;

      if (!currentDevice) {
        if (subscriptionsCount) return '/subscriptions/';
        return '/catalog';
      }

      let categoryName = '';
      let deviceName = '';

      const device = catalog?.gadgets?.find(
        (el: any) => el.id === currentDevice,
      );

      if (device) {
        const category = catalog?.category?.find(
          (el: any) => el.id === device.categoyID,
        );
        categoryName = category?.name || '';
        deviceName = `${device.name}/`;
      } else {
        const category = catalog?.category?.find(
          (el: any) => el.id === currentDevice,
        );
        categoryName = category?.name || '';
        deviceName = '';
      }

      if (categoryName) {
        return `/catalog/${categoryName}/${deviceName}`;
      }
      return '/catalog/';
    },
  },
  persist: true,
});
