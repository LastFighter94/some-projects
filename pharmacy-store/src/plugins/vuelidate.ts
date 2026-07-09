import { useVuelidate } from '@vuelidate/core';
import { defineNuxtPlugin } from 'nuxt/app';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('vuelidate', useVuelidate);
});
