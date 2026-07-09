<template>
  <div
    class="fullscreen bg-white text-secondary text-center q-pa-md flex flex-center"
  >
    <div>
      <div style="font-size: 30vh">404</div>

      <div class="text-h2" style="opacity: 0.4">Страница не найдена</div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="accent"
        to="/"
        label="На главную"
        no-caps
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'ErrorNotFound',
});
</script>
