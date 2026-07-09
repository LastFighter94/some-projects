/* eslint-disable */
// @ts-nocheck
import { nextTick } from 'vue';
import { createI18n } from 'vue-i18n';

import ru from '@/locales/ru.ts';
import en from '@/locales/en.ts';

let i18n;

export enum Languages {
  en = 'en',
  ru = 'ru'
}

const messages = {
  [Languages.ru]: ru,
  [Languages.en]: en
}

export function setI18nLanguage(locale: Languages) {
  loadLocaleMessages(locale);

  if (i18n.mode === 'legacy') {
    i18n.global.locale = locale;
  } else {
    i18n.global.locale.value = locale;
  }

  document.querySelector('html').setAttribute('lang', locale);
  localStorage.setItem('lang', locale);
}

export function loadLocaleMessages(locale: Languages) {
  // load locale messages with dynamic import
  // const messages = await import(
  //   /* webpackChunkName: "locale-[request]" */ `@/locales/${locale}.json`
  //   );

  // set locale and locale message
  // i18n.global.setLocaleMessage(locale, messages.default);
  i18n.global.setLocaleMessage(locale, messages[locale]);

  return nextTick();
}

export function translate (key: string, params = {}) {
  setupI18n()
  let message = key;

  try {
    message = i18n.global.t(key, params);
  } catch (e) {
    console.error(e);
  }

  return message;
}

export function getActiveLang(): Languages {
  return localStorage.getItem('lang') as Languages || Languages.ru;
}

export default function setupI18n() {
  if(!i18n) {
    const language = getActiveLang();

    i18n = createI18n({
      globalInjection: true,
      legacy: false,
      locale: language,
      fallbackLocale: Languages.ru
    });

    setI18nLanguage(language);
  }
  return i18n;
}
