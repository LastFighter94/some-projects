import { defineNuxtPlugin } from 'nuxt/app';
import { useFeedbackStore } from '@/entities/jivochat/store';

export default defineNuxtPlugin(
  ({
    $config: {
      public: { jivoSiteCode },
    },
  }) => {
    const loadJivoChat = () => {
      if (jivoSiteCode) {
        const feedbackStore = useFeedbackStore();

        const script = document.createElement('script');
        script.src = `//code.jivo.ru/widget/${jivoSiteCode}`;
        script.async = true;
        script.onload = () => feedbackStore.setIsJivochatLoaded(true);
        document.head.appendChild(script);
      }
    };

    setTimeout(() => loadJivoChat(), 5000);
  },
);
