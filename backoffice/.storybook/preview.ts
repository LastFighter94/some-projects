import type { Preview } from "@storybook/vue3";
import { setup } from '@storybook/vue3';
import i18n, { Languages, setI18nLanguage } from '@/utils/i18n';
import i18nPreview from 'storybook-i18n/preview';
import { createPinia } from 'pinia';
import { addons } from '@storybook/preview-api'

import '../src/assets/css/global.scss';
import './storybook.scss';

setup((app) => {
  app.use(i18n());
  app.use(createPinia());
});

// @ts-ignore
const i18nDecorators = i18nPreview?.decorators || [];

addons.getChannel().on('LOCALE_CHANGED', (newLocale) => {
  setI18nLanguage(newLocale)
});

const preview: Preview = {
  ...i18nPreview,
  decorators: [...i18nDecorators],
  globals: {
    locale: localStorage.getItem('lang') as Languages || Languages.ru,
    locales: Object.values(Languages).reduce((acc, lang) => {
      acc[lang] = lang;
      return acc;
    }, {}),
  },
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
