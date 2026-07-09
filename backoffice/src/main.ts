import './assets/css/global.scss';

import { ComponentPublicInstance, createApp } from 'vue';
import { createPinia } from 'pinia';

import router from './router';
import App from './App.vue';
import i18n from '@/utils/i18n';
import { logger } from './utils/logger';

const app = createApp(App);
/**
 * Глобальный обработчик ошибок Vue, который перехватывает
 * все ошибки в приложении и логирует их, при необходимости
 * преобразуя не-Error объекты в экземпляры класса Error
 */
app.config.errorHandler = (
  err: unknown,
  vm: ComponentPublicInstance | null,
  info: string,
) => {
  if (err instanceof Error) {
    logger.vueError(err, vm, info);
  } else {
    logger.vueError(new Error(String(err)), vm, info);
  }
};

app.use(i18n());
app.use(createPinia());
app.use(router);

app.mount('#app');
