<template>
  <div v-if="isVisiblePanel">
    <div :class="b(true, { status: statusPanel })">
      <UiContainer>
        Режим работы оператора КЦ - статус {{ statusCode }}
      </UiContainer>
    </div>

    <div v-if="isVisibleLoader" :class="b('loader')">
      <UiSpinLoader :size="100" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, nextTick } from 'vue';
import { useRoute } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import { UiContainer } from '@/shared/ui/blocks/container';
import { AsmPanelStatus } from '@/features/header/asm-panel/model.ts';
import { IframeMessage } from '@/entities/user/model';
import { sendPostMessage } from '@/shared/lib/post-message.ts';
import { useUserStore } from '@/entities/user';
import { useCartStore } from '@/entities/cart';
import { UiSpinLoader } from '@/shared/ui/spin-loader';

const route = useRoute();
const userStore = useUserStore();
const cartStore = useCartStore();

const statusPanel = ref(AsmPanelStatus.Waiting);
const statusCode = ref('0');
const sendToAnalytics = ref(true);

const { b } = useStyle('asm-panel');

const isVisiblePanel = computed(() => {
  return Boolean(route.query['asm-mode'] || userStore.isAsmRole);
});

const isVisibleLoader = computed(() => {
  return statusPanel.value === AsmPanelStatus.Waiting;
});

onMounted(() => {
  if (!isVisiblePanel.value) {
    return;
  }

  // уже настроено все - повторно не нужно настраивать
  if (userStore.isAsmRole) {
    statusPanel.value = AsmPanelStatus.Ready;
    statusCode.value = '88';
    sendToAnalytics.value = false;
    return;
  }

  nextTick(() => {
    userStore.clearASMTokens();
    sendAsmPanelReady();
  });

  // нужно получить токены из админки
  window.addEventListener('message', async (event) => {
    let message: any = null;
    let code = '';

    try {
      message = JSON.parse(event.data);
    } catch (e) {
      // console.error(e);
    }

    if (message) {
      // eslint-disable-next-line
      console.log('Получено от админки', message);
      code = '22';
    }

    if (
      message &&
      message.isAdmin &&
      message.accessToken &&
      message.adminToken
    ) {
      code = '33';

      userStore.setASMAccessToken(message.accessToken);
      userStore.setAdminAccessToken(message.adminToken);

      setTimeout(async () => {
        await userStore.initialize(true);
        await cartStore.fetchCart();

        statusPanel.value = AsmPanelStatus.Ready;
        statusCode.value = '44';
        sendToAnalytics.value = false;
      }, 1000);
    }

    if (code) {
      statusCode.value = code;
    }
  });
});

// сообщим админке то что мы готовы принимать токены для работы АСМ
function sendAsmPanelReady() {
  const message: IframeMessage = {
    isIframe: true,
    type: 'IframeReady',
  };

  statusCode.value = '11';

  sendPostMessage(message);

  setTimeout(() => {
    // если за 3 секунды не подгрузилось - отправим событие в аналитику
    if (sendToAnalytics.value && isVisibleLoader.value && window.dataLayer) {
      window.dataLayer.push({
        event: 'callcenter_loader_3s',
      });
    }
  }, 3000);
}
</script>

<style scoped lang="scss">
.asm-panel {
  height: 20px;
  background-color: #424242;
  color: white;
  padding: 2px 16px;
  font-size: 14px;
  position: relative;
  z-index: 51;

  &--status--ready {
    background-color: green;
  }

  &--status--waiting {
    background-color: #424242;
  }

  &--status--error {
    background-color: red;
  }

  &__loader {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.8);
    z-index: 50;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
}
</style>
