<template>
  <q-page class="full-height">
    <GridLoader />
    <div class="text-center text-tertiary text-h5">Выход из системы</div>
  </q-page>
</template>

<script setup lang="ts">
import { logout } from 'src/api/auth';
import { onMounted } from 'vue';

function redirectToHome() {
  window.location.href = '/';
}

onMounted(async () => {
  await logout();
  setTimeout(redirectToHome, 1000);
});
</script>

<style scoped lang="scss"></style>
