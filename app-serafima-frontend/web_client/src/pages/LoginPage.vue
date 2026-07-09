<template>
  <q-page class="full-height">
    <GridLoader v-if="!error" />
    <ErrorData v-if="error" :error="error" />
  </q-page>
</template>

<script setup lang="ts">
import {
  getAuthorizeUrl,
  receiveTokensByCode,
  redirectToLogin,
  refreshAccessToken,
  clearTokens,
} from 'src/api/auth';
import { ApiError } from 'src/api/coreApi';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const MAX_ATTEMPTS = 3;

const route = useRoute();
const router = useRouter();

const error = ref<null | unknown>(null);

function getLoginAttempt() {
  const attempt = Number(localStorage.getItem('login-attempt')) || 0;
  const timestamp = Number(localStorage.getItem('login-timestamp')) || 0;

  const MAX_LIFETIME = 15 * 1000; // 15 seconds

  if (!timestamp || Date.now() - timestamp > MAX_LIFETIME) {
    localStorage.removeItem('login-attempt');
    localStorage.removeItem('login-timestamp');
    return 0;
  }

  return attempt;
}

function setLoginAttempt(attempt: number) {
  localStorage.setItem('login-attempt', String(attempt));
  localStorage.setItem('login-timestamp', String(Date.now()));
}

function redirectToBlitz() {
  const attempt = getLoginAttempt();

  const next = localStorage.getItem('next');
  let nextUrl = (route.query.next as string) ?? '/';
  nextUrl = nextUrl.search('login') >= 0 ? '/' : nextUrl;
  if (!next || attempt === 0) {
    localStorage.setItem('next', nextUrl || '/');
  }
  const url = getAuthorizeUrl();

  window.location.href = url.href;
}

async function refreshTokenOrLogin() {
  const attempt = getLoginAttempt();
  try {
    await refreshAccessToken();
    const next = (route.query.next as string) || '/';

    if (next) {
      router.replace(next);
    }
  } catch (err) {
    clearTokens();
    if (err instanceof ApiError && err.code === 401 && attempt < MAX_ATTEMPTS) {
      setTimeout(redirectToBlitz, 1);
    } else {
      error.value = err;
    }
  }
}

async function getAuthToken(code: string) {
  let tokens;
  const attempt = getLoginAttempt();

  try {
    tokens = await receiveTokensByCode(code);
  } catch (err) {
    clearTokens();
    if (err instanceof ApiError && err.code === 401 && attempt < MAX_ATTEMPTS) {
      setTimeout(redirectToLogin, 1000);
    } else {
      error.value = err;
    }
  }

  if (tokens) {
    let next = localStorage.getItem('next');
    localStorage.removeItem('next');
    localStorage.removeItem('login-attempt');
    next = next && next.search('login') >= 0 ? '/' : next;
    router.push(next || '/');
  } else {
    setTimeout(redirectToLogin, 1);
  }
}

onMounted(async () => {
  const attempt = getLoginAttempt();
  if (route.query.code) {
    setLoginAttempt(attempt + 1);
    await getAuthToken(route.query.code as string);
  } else {
    await refreshTokenOrLogin();
  }
});
</script>

<style scoped lang="scss"></style>
