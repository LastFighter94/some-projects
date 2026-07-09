<template>
  <UiSidebar :show="show" @update:show="emit('update:show', $event)">
    <div :class="b(true)">
      <iframe
        v-if="show"
        ref="iframeRef"
        title="Сертификаты"
        src="https://egift.mgc-loyalty.ru/apteka366/shop"
        width="100%"
        height="100%"
        frameborder="0"
        allowfullscreen
      />
    </div>
  </UiSidebar>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiSidebar } from '@/shared/ui/sidebar';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

const iframeRef = ref<HTMLIFrameElement | null>(null);

watch(
  () => props.show,
  (newValue) => {
    if (newValue) {
      loadWidget(); // Загружаем скрипт только при открытии
    }
  },
);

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

const emit = defineEmits(['update:show']);
const { b } = useStyle('certificates-sidebar');
</script>

<style scoped lang="scss">
$block: certificates-sidebar;

.#{$block} {
  width: 100%;
  height: 100%;
}
</style>
