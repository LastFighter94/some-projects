<template>
  <div :class="b()">
    <NuxtLazyHydrate when-idle>
      <ClientOnly>
        <HeaderAsmPanel />
      </ClientOnly>
      <CheckoutHeader />
      <UiNotification :text="notificationText" />
      <BannerEndToEnd />
    </NuxtLazyHydrate>

    <slot />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { CheckoutHeader } from '@/features/checkout-header';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { BannerEndToEnd } from '@/features/banner/end-to-end';
import { UiNotification } from '@/shared/ui/notification';
import emitter from '@/utils/globalEventEmitter';
import { HeaderAsmPanel } from '@/features/header/asm-panel';

const { b } = useStyle('layout-checkout');
const userStore = useUserStore();

onMounted(() => {
  emitter.on('showNotification', showNotification);

  userStore.initialize();
});

const notificationText = ref('');

const showNotification = (text: string) => {
  notificationText.value = text;

  setTimeout(() => {
    notificationText.value = '';
  }, 6000);
};
</script>

<style scoped lang="scss">
$block: 'layout-checkout';

.#{$block} {
}
</style>
