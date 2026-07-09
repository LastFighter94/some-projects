import { defineNuxtPlugin } from 'nuxt/app';
import { useFeedbackStore } from '@/entities/jivochat/store';
import { THEME } from '@/shared/lib/theme';

export default defineNuxtPlugin(
  ({
    $config: {
      public: { feedBackWidgetId, theme },
    },
  }) => {
    const loadUxFeedback = () => {
      const feedbackStore = useFeedbackStore();
      const script = document.createElement('script');

      // eslint-disable-next-line no-underscore-dangle
      window._uxsSettings = { id: feedBackWidgetId };
      script.async = true;
      script.src = 'https://cdn.uxfeedback.ru/widget.js';
      script.onload = () => feedbackStore.setIsFeedbackLoaded(true);
      document.head.appendChild(script);
    };

    if (theme === THEME.GZ) {
      setTimeout(() => loadUxFeedback(), 5000);
    }
  },
);
