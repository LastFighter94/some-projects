import { defineStore } from 'pinia';

export const urlParam = {
  title: 'title',
  back: 'back',
  from: 'from',
  to: 'to',
  monitoring: 'monitoring',
  monitoring2: 'monitoring2',
  zoom: 'zoom',
  readonly: 'readonly',
  lead: 'lead',
} as const;

export type UrlParam = keyof typeof urlParam;

type UrlParamMap = {
  [k in UrlParam]: string | null;
};

type IState = UrlParamMap;

export const useUrlStore = defineStore('url', {
  state: (): IState => ({
    title: null,
    back: null,
    from: null,
    to: null,
    monitoring: null,
    monitoring2: null,
    zoom: null,
    readonly: null,
    lead: null,
  }),
  getters: {
    getQueryString(state): string {
      const query = Object.keys(urlParam)
        .filter((key) => state[key as UrlParam])
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(state[key as UrlParam] as string)}`,
        )
        .join('&');
      return query;
    },

    getParams(state): Partial<Record<UrlParam, string>> {
      const keys = Object.keys(urlParam).filter(
        (key) => state[key as UrlParam],
      );

      return keys.reduce(
        (acc, key) => {
          const paramKey = key as UrlParam;
          acc[paramKey] = state[paramKey] as string;
          return acc;
        },
        {} as Record<UrlParam, string>,
      );
    },
  },
  actions: {
    setQueryState(param: Record<UrlParam, string | null>) {
      Object.keys(param).forEach((key) => {
        const typedKey = key as UrlParam;
        this[typedKey] = param[typedKey];
      });
    },

    resetQueryState() {
      this.$state = {
        title: null,
        back: null,
        from: null,
        to: null,
        monitoring: null,
        monitoring2: null,
        zoom: null,
        readonly: null,
        lead: null,
      };
    },
  },
});
