export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (error, instance) => {
    // handle error, e.g. report to a service
    let errorString = '';
    let errorStack = '';
    let pagePath = '';
    let pageName = '';

    if (error) {
      errorString = error?.toString() || '';

      // @ts-ignore
      if (error?.stack) {
        // @ts-ignore
        errorStack = error?.stack?.toString() || '';
      }
    }

    if (instance && instance.$router && instance.$router.currentRoute) {
      pagePath = instance?.$router.currentRoute.value.fullPath;
      pageName = String(instance?.$router.currentRoute.value.name) || '';
    }

    const errorMessage = `${errorString}\n${errorStack}` || 'error';

    const errorData = {
      message: 'nuxtApp.hook.vue:error',
      errorMessage,
      pagePath,
      pageName,
    };

    // eslint-disable-next-line no-console
    console.error('errorData', errorData);
  };

  // Also possible
  nuxtApp.hook('vue:error', (error, instance) => {
    // handle error, e.g. report to a service
    let errorString = '';
    let errorStack = '';
    let pagePath = '';
    let pageName = '';
    let errorData = '';

    if (error) {
      errorString = error?.toString() || '';

      // @ts-ignore
      if (error?.stack) {
        // @ts-ignore
        errorStack = error?.stack?.toString() || '';
      }

      // @ts-ignore
      if (error?.data && typeof error?.data === 'object') {
        // @ts-ignore
        errorData = JSON.stringify(error?.data);
      }
    }

    if (instance && instance.$router && instance.$router.currentRoute) {
      pagePath = instance?.$router.currentRoute.value.fullPath;
      pageName = String(instance?.$router.currentRoute.value.name) || '';
    }

    const errorMessage = `${errorString}\n${errorStack}` || 'error';

    const errorResult = {
      message: 'nuxtApp.hook.vue:error',
      errorMessage,
      pagePath,
      pageName,
      errorData,
    };

    // eslint-disable-next-line no-console
    console.error('errorResult', errorResult);
  });
});
