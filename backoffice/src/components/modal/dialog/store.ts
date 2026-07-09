import { ref, ComponentInternalInstance } from 'vue';
import { defineStore } from 'pinia';
import { modalDialog } from '@/components/modal/dialog';

export const useModalDialogStore = defineStore('modalDialog', () => {
  const openedDialogQueue = ref<Array<ComponentInternalInstance>>([]);

  function openDialog(dialogInstance: ComponentInternalInstance) {
    if (!dialogInstance) {
      return;
    }

    // пройдемся по всем открытым диалогам и скроем их
    openedDialogQueue.value.forEach((dialog) => {
      (dialog.exposed as InstanceType<typeof modalDialog>).tempHide();
    });

    openedDialogQueue.value.push(dialogInstance as any);

    // console.log('openDialog', openedDialogQueue.value);
  }

  function closeDialog(dialogInstance: ComponentInternalInstance) {
    // удалим этот диалог
    const index = openedDialogQueue.value.findIndex((dialog) => dialog.uid === dialogInstance.uid);

    if (index >= 0) {
      openedDialogQueue.value.splice(index, 1);

      const lastDialog = openedDialogQueue.value[openedDialogQueue.value.length - 1];

      // откроем предыдущий диалог
      if (lastDialog) {
        (lastDialog.exposed as InstanceType<typeof modalDialog>).tempShow();
      }
    }

    // console.log('closeDialog', openedDialogQueue.value);
  }

  return { openDialog, closeDialog };
});
