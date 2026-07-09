<template>
  <ModalDialog
    :show="show"
    :is-fullscreen="{ mobile: true }"
    :offset="ModalDialogOffset.none"
    max-width="720px"
    min-height="780px"
    @update:show="emit('update:show', $event)"
  >
    <template #content>
      <div :class="b(true)">
        <div v-if="!isReady" :class="b('spinner')">
          <UiSpinLoader :size="42" />
        </div>

        <iframe
          v-if="show"
          ref="iframeRef"
          title="Сертификаты"
          src="https://egift.mgc-loyalty.ru/gorzdrav/shop"
          width="720px"
          height="780px"
          frameborder="0"
          allowfullscreen
          style="opacity: 0"
          @load="onIframeLoad"
        />
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ModalDialog, ModalDialogOffset } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { UiSpinLoader } from '@/shared/ui/spin-loader';

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

const iframeRef = ref<HTMLIFrameElement | null>(null);
const isReady = ref(false);

onMounted(() => {
  loadWidget();
});

const loadWidget = () => {
  const scriptSrc = 'https://minio.mgc-loyalty.ru/widget/widget2.js';

  // Проверка на наличие скрипта
  if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
    const script = document.createElement('script');
    script.src = scriptSrc;
    script.defer = true;
    document.body.appendChild(script);
  }
};

const onIframeLoad = () => {
  isReady.value = true;
  if (iframeRef.value) {
    iframeRef.value.style.opacity = '1';
  }
};

const emit = defineEmits(['update:show']);
const { b } = useStyle('certificates-modal');
</script>

<style scoped lang="scss">
$block: certificates-modal;

.#{$block} {
  &__spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: fit-content;
    height: fit-content;
  }
}
</style>
