import { useNuxtApp } from 'nuxt/app';
import { NuxtApp } from 'nuxt/dist/app/nuxt';

export interface OSLog {
  index: string;
  message: string;
}

export function openSearchServerLog<T extends OSLog>(data: T) {
  let nuxtApp: NuxtApp | null = null;

  try {
    nuxtApp = useNuxtApp();
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }

  if (process?.server && nuxtApp && nuxtApp.$osLogger) {
    // @ts-ignore
    nuxtApp.$osLogger.log('info', data);
  } else {
    // eslint-disable-next-line
    console.info(data);
  }
}
