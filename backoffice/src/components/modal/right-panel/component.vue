<template>
  <Teleport v-if="renderDOM" to="body">
    <div :class="b({ view })">
      <uiAnimation :is-show="showModal" :name="UiAnimationNames.opacity">
        <div
          :class="b('backdrop')"
          @click="closeModal"
        />
      </uiAnimation>

      <uiAnimation :is-show="showModal" :name="UiAnimationNames.right">
        <div
          :class="b('container')"
          :style="`--modal-max-width: ${maxWidth};`"
          @click.stop>

          <div :class="b('control-buttons')">
            <slot name="header-buttons" />

            <uiIcon
              :class="b('close-icon')"
              name="cross"
              :size="24"
              @click="closeModal"
            />
          </div>

          <blockLoader
            :loading-text="$t('block.loader.loading')"
            :success-text="$t('block.loader.finished')"
            :status="loaderStatus"
          >
            <div :class="b('content')">
              <div v-if="title" :class="b('title')">
                {{ title }}
              </div>

              <slot />
            </div>
          </blockLoader>
        </div>
      </uiAnimation>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onMounted, PropType, ref, watch } from 'vue';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { useStyle } from '@/utils/style.ts';
import { lockBodyScroll, unlockBodyScroll } from '@/helpers/scroll.ts';
import { UiModalRightPanelEvents, UiModalRightPanelViews } from '@/components/modal/right-panel/model.ts';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';
import { uiAnimation } from '@/components/ui/animation';
import { blockLoader } from '@/components/blocks/loader';
import { uiIcon } from '@/components/ui/icon';

const emit = defineEmits(Object.values(UiModalRightPanelEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * Заголовок
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * Максимальная ширина модалки
   */
  maxWidth: {
    type: String,
    default: '587px',
  },
  /**
   * Статус загрузки
   */
  loaderStatus: {
    type: String as PropType<BlockLoaderStatuses>,
    validator: (val: BlockLoaderStatuses) => Object.values(BlockLoaderStatuses).includes(val),
    default: BlockLoaderStatuses.default,
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<UiModalRightPanelViews>,
    validator: (val: UiModalRightPanelViews) => Object.values(UiModalRightPanelViews).includes(val),
    default: () => UiModalRightPanelViews.primary,
  },
});

const { b } = useStyle('modal-right-panel');

const showModal = ref(false);
const renderDOM = ref(props.visible);

watch(() => props.visible, (visible) => {
  if (visible) {
    openModal();
  } else if (renderDOM.value) {
    closeModal();
  }
});

onMounted(() => {
  if (props.visible) {
    openModal();
  }
});

function openModal() {
  renderDOM.value = true;
  lockBodyScroll();

  nextTick(() => {
    showModal.value = true;
  });
}

function closeModal() {
  unlockBodyScroll();
  showModal.value = false;

  setTimeout(() => {
    renderDOM.value = false;
    emit(UiModalRightPanelEvents.updateVisible, false);
  }, 450);
}

defineExpose({ closeModal });
</script>

<style scoped lang="scss">
$block: "modal-right-panel";

.#{$block} {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;

  &__backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;

    background: color('black', 0.6);
  }

  &__container {
    @include scrollbar;

    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    z-index: 2;
    max-width: var(--modal-max-width);
    background-color: color('white');
    box-sizing: border-box;
    padding: 64px 40px;
    overflow-y: auto;
  }

  &__control-buttons {
    position: fixed;
    top: 16px;
    right: 16px;
    display: flex;
    gap: 34px;
    align-items: center;
    z-index: 2;
  }

  &__close-icon {
    transition: color 0.25s;

    @include hover {
      cursor: pointer;
      color: color(secondary-gray-4);
    }
  }

  &__title {
    @include fontBold24;
    margin-bottom: 24px;
  }

  &--view {
    &--secondary {
      .#{$block} {
        &__container {
          padding: 16px 32px 32px 32px;
        }

        &__control-buttons {
          right: 32px;
        }
      }
    }
  }
}
</style>
