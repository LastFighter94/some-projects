import { defineStore } from 'pinia';

export const useFeedbackStore = defineStore('feedback', () => {
  const isJivochatLoaded = ref<boolean>(false);
  const isFeedbackLoaded = ref<boolean>(false);

  function setIsJivochatLoaded(isLoaded: boolean) {
    isJivochatLoaded.value = isLoaded;
  }

  function setIsFeedbackLoaded(isLoaded: boolean) {
    isFeedbackLoaded.value = isLoaded;
  }

  return {
    isJivochatLoaded,
    isFeedbackLoaded,

    setIsJivochatLoaded,
    setIsFeedbackLoaded,
  };
});
