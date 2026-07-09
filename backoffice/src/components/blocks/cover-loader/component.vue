<template>
  <div v-if="renderDOM" :class="b()">
    <uiLoader
      :class="b('loader-component')"
      :size="size"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiLoader } from '@/components/ui/loader';

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * Не сразу выключаем лоадер
   */
  timeout: {
    type: Number,
    default: 300,
  },
  /**
   * Размер лоадера
   */
  size: {
    type: Number,
    default: 90,
  },
});

const { b } = useStyle('block-cover-loader');

const renderDOM = ref(props.visible);
const startLoadingTime = ref(0);

watch(() => props.visible, (visible) => {
  if (visible) {
    openModal();

    // отменили загрузку - возможно слишком быстро и надо будет подождать
  } else if (renderDOM.value && startLoadingTime.value !== 0) {
    const currentTime = new Date().getTime();
    const diff = currentTime - startLoadingTime.value;

    if (diff >= props.timeout) {
      closeModal();
    } else {
      setTimeout(() => {
        closeModal();
      }, props.timeout - diff);
    }
    // что-то не по плану
  } else {
    closeModal();
  }
});

onMounted(() => {
  if (props.visible) {
    openModal();
  }
});

function openModal() {
  startLoadingTime.value = new Date().getTime();
  renderDOM.value = true;
}

function closeModal() {
  startLoadingTime.value = 0;
  renderDOM.value = false;
}
</script>

<style scoped lang="scss">
.block-cover-loader {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: color(secondary-gray-1, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  color: color(primary-blue);
  z-index: 10;
  user-select: none;

  &__loader-component {
    margin: 0 auto;
  }
}
</style>
