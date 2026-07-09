import { onBeforeUnmount, onMounted, ref } from 'vue';
import { defineStore } from 'pinia';
import emitter from '@/utils/globalEventEmitter.ts';
import { id } from '@/helpers';
import { UIToastViews } from '@/components/ui/toast/model.ts';

export interface Toast {
  id: string,
  title: string
  message?: string
  isError?: boolean
  view?: UIToastViews
}

export const useStatusToastStore = defineStore('status-toast', () => {
  const toasts = ref<Array<Toast>>([]);

  onMounted(() => {
    emitter.on('Axios.Error', onAxiosError);
  });

  onBeforeUnmount(() => {
    emitter.off('Axios.Error', onAxiosError);
  });

  function addToast(toast: Omit<Toast, 'id'>) {
    toast.view = toast.view || UIToastViews.secondary;

    toasts.value.push({
      id: id(),
      ...toast,
    });
  }

  function removeToast(id: string) {
    const index = toasts.value.findIndex((toast) => toast.id === id);

    if (index >= 0) {
      toasts.value.splice(index, 1);
    }
  }

  function onAxiosError(params: { title: string, message: string, errorCode: string }) {
    addToast({ ...params, isError: true, view: UIToastViews.primary });
  }

  return {
    toasts,
    addToast,
    removeToast,
  };
});
