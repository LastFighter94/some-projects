<template>
  <modalDialog v-model:visible="isVisible">
    <template #container>
      <div :class="b()">
        <div :class="b('header')">
          <div>
            <div
              v-if="username"
              :class="b('user-hint')"
            >
              <span :class="b('user-label')">
                {{ $t('page.clients-list-item.browserUserHint') }}:
              </span>
              <span :class="b('user-username')">
                <uiIcon name="user" />
                {{ username }}
              </span>
              <a
                v-if="phoneNumber"
                :class="b('user-support')"
                :href="`tel:${phoneNumber}`"
              >
                <uiIcon name="phone" /> {{ phoneNumber }}
              </a>
            </div>
          </div>
          <div>
            <div :class="b('timer')">
              <uiIcon name="clock" />
              <span>{{ $t('page.clients-list-item.browserRemainingTime') }}:</span>
              <span :class="b('clock')">{{ countdown.formattedTime.value }}</span>
            </div>
          </div>
          <formButton
            :view="FormButtonViews.secondary"
            @click="closeModal"
          >
            {{ $t('page.clients-list-item.closeBrowser') }}
          </formButton>
        </div>
        <div :class="b('iframe-wrap')">
          <iframe
            v-if='iframeUrl'
            :class="b('iframe')"
            :src="iframeUrl"
            title=""
            ref="iframeRef"
          />
        </div>
      </div>
    </template>
  </modalDialog>

</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { modalDialog } from '@/components/modal/dialog';
import { uiIcon } from '@/components/ui/icon';
import { useCountdown } from '@/composables/misc/countdown-timer';
import { useStyle } from '@/utils/style';
import { IframeMessage } from '@/pages/administration/clients/item/model.ts';

const props = defineProps<{
  autoClose?: boolean
  minutes: number
  seconds: number
  username?: string
  iframeUrl?: string
  phoneNumber?: string
}>();

const emit = defineEmits(['cancel']);

const isVisible = defineModel<boolean>('visible');

const { b } = useStyle('clients-list-item-browser');

const iframeRef = ref<HTMLIFrameElement | null>(null);

const countdown = useCountdown({
  initialMinutes: props.minutes,
  initialSeconds: props.seconds,
  onComplete() {
    if (props.autoClose) {
      closeModal();
    }
  },
});

onMounted(() => {
  countdown.start();
  listenStartMessages();
});

function closeModal() {
  countdown.reset();
  emit('cancel');
}

function listenStartMessages() {
  // console.log('iframeRef', iframeRef.value);

  // if (iframeRef.value && iframeRef.value?.contentWindow) {
  //   console.log('iframeRef', iframeRef.value?.contentWindow);
  //
  //   setInterval(() => {
  //     iframeRef.value?.contentWindow.postMessage('test message', '*');
  //   }, 800);
  // }

  window.addEventListener('message', (event) => {
    let message: IframeMessage | null = null;

    try {
      message = JSON.parse(event.data);
    } catch (e) {
      // console.error(e);
    }

    // console.log('message backoffice', event);
    if (message && message.isIframe) {
      // eslint-disable-next-line
      console.log(`Получено от сайта ${message}`);

      if (message.type === 'RedirectToPayment' && message.redirectUrl) {
        window.open(message.redirectUrl, '_blank')?.focus();
      }

      if (message.type === 'LogoutUser') {
        closeModal();
      }
    }
  });
}
</script>

<style scoped lang="scss">
$block: clients-list-item-browser;

.#{$block} {
  display: grid;
  width: calc(100vw - 20px);
  height: calc(100vh - 20px);
  background: white;
  border-radius: 12px;
  grid-template-rows: auto 1fr;
  overflow: hidden;

  &__header {
    height: 64px;
    padding: 0 16px;
    background: color(primary-blue);
    display: grid;
    align-items: center;
    grid-template-columns: 1fr auto auto;
    gap: 40px;
  }

  &__iframe-wrap {
    position: relative;
    overflow: hidden;
  }

  &__iframe {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    border: 0;
    outline: none;
  }

  &__timer {
    @include fontSemi16;
    color: white;
    display: inline-flex;
    gap: 8px;
    align-items: center;
    padding-top: 4px;
  }

  &__user-hint {
    color: white;
    display: inline-flex;
    align-items: center;
    padding: 4px;
  }

  &__user-label {
    @include fontBold14;
    text-transform: uppercase;
    padding-top: 1px;
  }

  &__user-username {
    @include fontBold16;
    margin: 0 20px 0 8px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  &__user-support {
    @include fontBold16;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    color: white;
    text-decoration: none;
  }

  &__clock {
    min-width: 5ch;
    text-align: left;
  }
}
</style>
