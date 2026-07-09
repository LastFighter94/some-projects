import { defineNuxtPlugin } from 'nuxt/app';
import DaDataNext from 'vue-dadata-3';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(DaDataNext, {
    token: 'c5e351b0d3788b3eebea1e9f620e92f7c1c05079',
    // token: '6e39f18e7a00ef15a3a64c2fc3195819bd44ef68',
  });
});
