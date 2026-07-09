<template>
  <appLayout v-if="userStore.isInitialized">
    <RouterView />
  </appLayout>
  <statusToast />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import { appLayout } from '@/components/layouts/app';
import { statusToast } from '@/features/base/status-toast';
import { useUserStore } from '@/store/user.ts';

const userStore = useUserStore();
</script>
