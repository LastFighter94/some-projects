<template>
  <NuxtLoadingIndicator :color="loadingColor" />
  <CookieModal
    v-if="isVisibleCookieModal && route.name !== 'checkout'"
    @accept="accept"
  />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, provide, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { checkoutApi } from '@/entities/checkout';
import { userApi } from '@/entities/user';
import { CookieModal } from '@/pages/cookie/components/cookie-modal';
import { useLocalStorage } from '@/shared/lib/browser';
import { KEY_OF_COOKIE_MODAL } from '@/shared/config';

const route = useRoute();
const cookieModalStorage = useLocalStorage(KEY_OF_COOKIE_MODAL, false);

const isShowCookieModal = ref(false);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

provide('checkoutApi', checkoutApi);
provide('userApi', userApi);

function accept() {
  cookieModalStorage.set(true);

  isShowCookieModal.value = false;
}

const loadingColor = computed(() => {
  return isDefaultTheme ? '#004b80' : '#00997b';
});

const isVisibleCookieModal = computed(
  () => !cookieModalStorage.value && isShowCookieModal.value,
);

onMounted(() => {
  isShowCookieModal.value = true;
});
</script>
