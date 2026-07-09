import { ref } from 'vue';
import { dictionaryApi } from '~/entities/dictionary';

export function useGetDoc(docKey: string) {
  const body = ref<string>('');
  const title = ref<string>('');
  const isLoading = ref<boolean>(false);

  const getDoc = async () => {
    try {
      isLoading.value = true;
      const { doc } = await dictionaryApi.getTextInfo(docKey);

      title.value = doc.title;
      body.value = doc.body;
    } catch (error: any) {
      console.log('Catch error:', error);

      const apiError = error?.response?.data;

      if (apiError?.error) {
        console.log('API error from catch:', apiError.error);
      }
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(async () => {
    await getDoc();
  });

  return {
    body,
    title,
    isLoading,
  };
}
