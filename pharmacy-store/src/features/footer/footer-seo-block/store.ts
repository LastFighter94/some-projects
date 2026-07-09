import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

export const useFooterSeoStore = defineStore('footerSeo', () => {
  const seoHtml = ref('');

  const router = useRouter();

  router.beforeEach(() => {
    seoHtml.value = '';
    return true;
  });

  async function setData(seoData: string) {
    seoHtml.value = seoData;
    return true;
  }

  return {
    seoHtml,
    setData,
  };
});
