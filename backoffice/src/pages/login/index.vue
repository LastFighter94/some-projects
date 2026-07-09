<template>
  <div :class="b()">
    <div :class="b('title')">
      {{ $t('page.auth.welcome') }}
    </div>
    <featureAuthForm :class="b('form')" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { featureAuthForm } from '@/features/base/auth-form';
import { useUserStore } from '@/store/user.ts';

const store = useUserStore();
const router = useRouter();
const { b } = useStyle('auth-page');

onMounted(() => {
  if (store.isAuthorized) {
    router.back();
  }
});
</script>

<style scoped lang="scss">
  .auth-page {
    display: block;

    &__title {
      @include fontBold36;
    }

    &__form {
      margin-top: 8px;
    }
  }
</style>
