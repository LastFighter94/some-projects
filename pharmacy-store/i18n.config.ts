import ru366 from '@/locales/ru.366';
import ruGz from '@/locales/ru.gz';
import { defineI18nConfig } from './.nuxt/imports';

enum Languages {
  ru366 = 'ru.366',
  ruGz = 'ru.gz',
}

const i18n = defineI18nConfig(() => ({
  globalInjection: true,
  legacy: false,
  locale: ['gz', 'lot'].includes(import.meta.env.VITE_THEME)
    ? Languages.ruGz
    : Languages.ru366,
  fallbackLocale: Languages.ru366,
  messages: {
    [Languages.ru366]: ru366,
    [Languages.ruGz]: ruGz,
  },
}));

export default i18n;
