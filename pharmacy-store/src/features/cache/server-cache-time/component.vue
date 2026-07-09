<template>
  <NuxtLazyHydrate>
    <div
      v-if="isCacheEnabled"
      style="border-top: 1px solid #e5e5e5; display: none"
    >
      {{ serverData }} v. {{ nuxtRelease }}
    </div>
  </NuxtLazyHydrate>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';

const {
  public: { isCacheEnabled, nuxtRelease },
} = useRuntimeConfig();

const serverData =
  process.server && isCacheEnabled
    ? `isServer cache time ${getCurrentTime()}`
    : 'isClient';

function getCurrentTime() {
  const date = new Date();
  const formNumber = (n: number) => (n > 9 ? n : `0${n}`);
  return `${formNumber(date.getHours())}:${formNumber(date.getMinutes())}:${formNumber(date.getMilliseconds())}`;
}
</script>

<style scoped lang="scss"></style>
