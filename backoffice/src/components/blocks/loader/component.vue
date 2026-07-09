<template>
  <div :class="b()">
    <div :class="b('content', { hide: actualStatus !== BlockLoaderStatuses.default })">
      <slot />
    </div>

    <uiAnimation
      v-if="showLoader"
      :is-show="actualStatus !== BlockLoaderStatuses.default"
      :name="UiAnimationNames.bounce"
      :class="b('loader')"
    >
      <div :class="b('loader')">
        <div>
          <div v-if="hasTitle" :class="b('title')" v-html="title" />
          <uiLoader
            :class="b('loader-component')"
            :size="size"
            :is-success="actualStatus === BlockLoaderStatuses.success"
          />
        </div>
      </div>
    </uiAnimation>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { computed, ref, watch } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiLoader } from '@/components/ui/loader';
import { BlockLoaderEvents, BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { uiAnimation } from '@/components/ui/animation';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';

const emit = defineEmits(Object.values(BlockLoaderEvents));

const props = defineProps({
  /**
   * Размер лоадера
   */
  size: {
    type: Number,
    default: 65,
  },
  /**
   * Статус загрузки
   */
  status: {
    type: String as PropType<BlockLoaderStatuses>,
    validator: (val: BlockLoaderStatuses) => Object.values(BlockLoaderStatuses).includes(val),
    default: BlockLoaderStatuses.default,
  },
  /**
   * Текст - когда идет лоадинг {props.status=loading}
   */
  loadingText: {
    type: String,
    default: '',
  },
  /**
   * Текст - когда успешно все прошло {props.status=success}
   */
  successText: {
    type: String,
    default: '',
  },
  /**
   * Показывать сам svg лоадер
   */
  showLoader: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('block-loader');

const timeout = 700;

const startLoadingTime = ref(0);

const actualStatus = ref<BlockLoaderStatuses>(props.status);

const hasTitle = computed(() => Boolean(props.loadingText || props.successText));

const title = computed(() => {
  const emptyText = props.loadingText || props.successText ? '&nbsp;' : '';

  switch (actualStatus.value) {
    case BlockLoaderStatuses.loading:
      return props.loadingText || emptyText;
    case BlockLoaderStatuses.success:
      return props.successText || emptyText;
    default:
      return emptyText;
  }
});

watch(() => props.status, (status) => {
  // начали загрузку - сразу покажем лоадер
  if (status === BlockLoaderStatuses.loading) {
    startLoadingTime.value = new Date().getTime();
    actualStatus.value = status;

  // отменили загрузку - возможно слишком быстро и надо будет подождать
  } else if (startLoadingTime.value !== 0) {
    const currentTime = new Date().getTime();
    const diff = currentTime - startLoadingTime.value;

    if (diff >= timeout) {
      startLoadingTime.value = 0;
      actualStatus.value = status;
      emitSuccess();
    } else {
      setTimeout(() => {
        startLoadingTime.value = 0;
        actualStatus.value = status;
        emitSuccess();
      }, timeout - diff);
    }

  // что-то не по плану
  } else {
    startLoadingTime.value = 0;
    actualStatus.value = status;
  }
});

function emitSuccess() {
  if (actualStatus.value !== BlockLoaderStatuses.success) {
    return;
  }

  emit(BlockLoaderEvents.success);
}
</script>

<style scoped lang="scss">
.block-loader {
  position: relative;

  &__content {
    opacity: 1;
    transition: opacity 0.65s ease-in;

    &--hide {
      opacity: 0;
      transition: opacity 0.25s;
      pointer-events: none;
    }
  }

  &__title {
    @include fontBold20;
    margin-bottom: 32px;
    color: color(primary-black);
  }

  &__loader {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(primary-blue);
  }

  &__loader-component {
    margin: 0 auto;
  }
}
</style>
