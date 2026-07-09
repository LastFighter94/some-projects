<template>
  <NuxtLayout :name="layoutName">
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';

// тут можно использовать middleWare на авторизацию

const route = useRoute();
const layoutName = ref<'default' | 'catalog' | 'print'>('default');

watch(
  () => route.name,
  (name) => {
    // definePageMeta не отрабатывал - есть такой bug в nuxt 3.17, видимо связано с тем что посносили pages в router
    // или может быть с чем-то другим
    if (name === 'print-act') {
      layoutName.value = 'print';
    } else if (name !== 'home') {
      layoutName.value = 'catalog';
    } else {
      layoutName.value = 'default';
    }
  },
  { deep: true, immediate: true },
);
</script>
