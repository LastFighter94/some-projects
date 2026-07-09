import { ref } from 'vue';

export function useConfirmModalDialog() {
  const isConfirmDialogOpen = ref(false);
  let resolveDialog: null | ((value: unknown) => void) = null;

  const closeConfirmDialog = () => {
    isConfirmDialogOpen.value = false;
    if (resolveDialog) {
      resolveDialog(false);
      resolveDialog = null;
    }
  };

  const showConfirmDialog = () => {
    isConfirmDialogOpen.value = true;

    return new Promise((resolve: (value: unknown) => void) => {
      resolveDialog = resolve;
    });
  };

  const resolveConfirmDialog = (result: boolean) => {
    isConfirmDialogOpen.value = false;

    if (resolveDialog) {
      resolveDialog(result);
      resolveDialog = null;
    }
  };

  return {
    isConfirmDialogOpen,
    closeConfirmDialog,
    showConfirmDialog,
    resolveConfirmDialog,
  };
}
