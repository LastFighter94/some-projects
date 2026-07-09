import { defineNuxtPlugin } from 'nuxt/app';

export default defineNuxtPlugin(
  ({
    $config: {
      public: { mindboxEndpointId },
    },
  }) => {
    const loadScript = () => {
      const script = document.createElement('script');
      script.src = 'https://api.mindbox.ru/scripts/v1/tracker.js';
      script.async = true;
      script.onload = function () {
        if (mindboxEndpointId) {
          // @ts-ignore
          mindbox('create', {
            endpointId: mindboxEndpointId,
          });
        } else {
          // @ts-ignore
          mindbox('create');
        }
      };
      document.head.appendChild(script);
    };

    setTimeout(() => loadScript(), 200);
  },
);
