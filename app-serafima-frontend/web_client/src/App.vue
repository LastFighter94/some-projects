<template>
  <router-view />
</template>

<script setup lang="ts">
import { useMainStore } from 'stores/mainStore';
import { getTokenData } from 'src/api/auth';
import { useMetaWatcher } from 'src/composables/useMetaWatcher';
import { onMounted, onUnmounted } from 'vue';

defineOptions({
  name: 'App',
});

const metaWatcher = useMetaWatcher();
const mainStore = useMainStore();

if (process.env.NODE_ENV === 'development') {
  mainStore.setIsDev();
}

const user = getTokenData() as {
  login: string;
  last_name: string;
  first_name: string;
  patronymic: string;
  email: string;
  work_email: string;
};

if (user) {
  mainStore.setUserInfo(user);
}

onMounted(() => {
  if (!mainStore.isDev) {
    metaWatcher.start();
  }
});
onUnmounted(metaWatcher.stop);
</script>
