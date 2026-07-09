
import type { Preview } from "@storybook/vue3";
import { setup } from '@storybook/vue3';
import i18n from '@/utils/i18n';
import { createPinia } from 'pinia';

import '../src/assets/css/global.scss';
import './storybook.scss';

setup((app) => {
  app.use(i18n());
  app.use(createPinia());
});

const preview: Preview = {
  globals: {
    locale: "ru",
    locales: {
      en: "English",
      ru: "Russian"
    },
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
