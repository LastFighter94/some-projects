<template>
  <div :class="b()">
    <ui-toast
      v-for="toast in store.toasts"
      :key="toast.id"
      :show-timeout="7000"
      v-bind="toast"
      @close="remove(toast.id)"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiToast } from '@/components/ui/toast';
import { useStatusToastStore } from '@/features/base/status-toast/store/status.ts';

const { b } = useStyle('status-toast');

const store = useStatusToastStore();

function remove(id: string) {
  store.removeToast(id);
}
</script>

<style lang="scss" scoped>
.status-toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 450px;
  z-index: 800;

  & * + * {
    margin-top: 12px;
  }
}
</style>
