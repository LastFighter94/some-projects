<template>
  <Teleport v-if="renderDOM" to="body">
    <div :class="b({ gaps, hide: !tempShowModal })">
      <uiAnimation :is-show="showModal" :name="UiAnimationNames.opacity">
        <div
          :class="b('backdrop')"
        />
      </uiAnimation>

      <uiAnimation :is-show="showModal" :name="UiAnimationNames.bounce">
        <div
          :class="b('inner')"
          :style="`--modal-max-width: ${maxWidth}; --modal-max-height: ${maxHeight}; --modal-min-height: ${minHeight}`"
        >
          <slot name="container" v-bind="{ closeModal }">
            <div :class="b('container')" @click.stop>
              <uiIcon
                :class="b('close-icon')"
                name="cross"
                :size="24"
                @click="closeModal"
              />

              <div v-if="$slots.header || title" :class="b('header')">
                <blockLoader
                  :status="loaderStatus"
                  :show-loader="false"
                >
                  <div
                    v-if="title"
                    :class="b('title')"
                  >
                    {{ title }}
                  </div>
                  <slot name="header" />
                </blockLoader>
              </div>

              <blockLoader
                :loading-text="$t('block.loader.loading')"
                :success-text="$t('block.loader.finished')"
                :status="loaderStatus"
              >
                <div :class="b('content')">
                  <slot />
                </div>
              </blockLoader>

              <div
                v-if="$slots.footer"
                :class="b('footer')"
              >
                <blockLoader
                  :status="loaderStatus"
                  :show-loader="false"
                >
                  <slot name="footer" />
                </blockLoader>
              </div>
            </div>
          </slot>
        </div>
      </uiAnimation>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { nextTick, onMounted, ref, watch, getCurrentInstance, ComponentInternalInstance } from 'vue';
import { lockBodyScroll, unlockBodyScroll } from '@/helpers/scroll';
import { useStyle } from '@/utils/style.ts';
import { uiAnimation } from '@/components/ui/animation';
import { ModalDialogEvents, ModalDialogGaps } from '@/components/modal/dialog/model.ts';
import { uiIcon } from '@/components/ui/icon';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';
import { blockLoader } from '@/components/blocks/loader';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { useModalDialogStore } from '@/components/modal/dialog/store.ts';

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
    default: '400px',
  },
  /**
   * Минимальная высота модалки
   */
  minHeight: {
    type: String,
    default: '50px',
  },
  /**
   * Максимальная высота модалки
   */
  maxHeight: {
    type: String,
    default: 'calc(100vh - 250px)',
  },
  /**
     * Варианты отступов
     */
  gaps: {
    type: String as PropType<ModalDialogGaps>,
    validator: (val: ModalDialogGaps) => Object.values(ModalDialogGaps).includes(val),
    default: ModalDialogGaps.medium,
  },
  /**
   * Статус загрузки
   */
  loaderStatus: {
    type: String as PropType<BlockLoaderStatuses>,
    validator: (val: BlockLoaderStatuses) => Object.values(BlockLoaderStatuses).includes(val),
    default: BlockLoaderStatuses.default,
  },
});

const emit = defineEmits(Object.values(ModalDialogEvents));

const instance = getCurrentInstance();

const store = useModalDialogStore();

const { b } = useStyle('modal-dialog');

const showModal = ref(false);
const tempShowModal = ref(true);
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
  store.openDialog(instance as ComponentInternalInstance);

  nextTick(() => {
    showModal.value = true;
  });
}

function closeModal() {
  unlockBodyScroll();
  showModal.value = false;

  setTimeout(() => {
    store.closeDialog(instance as ComponentInternalInstance);
  }, 200);

  setTimeout(() => {
    renderDOM.value = false;
    emit(ModalDialogEvents.updateVisible, false);
  }, 450);
}

/**
 * Метод внутренний - нужен в сторе - когда открываем 2 модалки предыдущую скрываем
 */
function tempHide() {
  tempShowModal.value = false;
}

/**
 * Метод внутренний - нужен в сторе - когда открываем 2 модалки
 */
function tempShow() {
  tempShowModal.value = true;
}

defineExpose({ closeModal, tempHide, tempShow });
</script>

<style scoped lang="scss">
$block: "modal-dialog";

.#{$block} {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  transition: opacity 0.25s;

  &--hide {
    opacity: 0;
  }

  &--gaps {
    &--none {
      .#{$block} {
        &__header {
          padding: 0;
        }
      }
    }

    &--medium {
      .#{$block} {
        &__header {
          padding: 24px 24px 0;
        }

        &__footer {
          padding: 10px calc(24px - var(--scroll-width)) 24px 24px;
        }

        &__content {
          padding: 24px calc(24px - var(--scroll-width)) 22px 24px;
        }
      }
    }

    &--large {
      .#{$block} {
        &__header {
          padding: 64px 48px 0;
        }

        &__footer {
          padding: 10px calc(48px - var(--scroll-width)) 48px 48px;
        }

        &__content {
          padding: 64px calc(48px - var(--scroll-width)) 66px 48px;
        }
      }
    }
  }

  &__backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;

    background: color('black', 0.6);
  }

  &__inner {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__container {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    width: calc(100% - 40px);
    max-width: var(--modal-max-width);
    margin: 20px;
    box-sizing: border-box;
    background-color: color('white');
    border-radius: 12px;
    overflow: hidden;
    position: relative;
  }

  &__header {
    flex: 0 0 auto;
    padding-bottom: 32px;
  }

  &__content {
    @include scrollbar;

    flex: 1;
    max-height: var(--modal-max-height, 100vh);
    min-height: var(--modal-min-height, 20px);
    overflow-y: auto;
  }

  &__footer {
    flex: 0 0 auto;
    overflow: hidden;
    z-index: 2;
  }

  &__close-icon {
    position: absolute;
    top: 26px;
    right: 24px;
    color: color(primary-black);
    transition: color 0.25s;
    z-index: 2;

    @include hover {
      cursor: pointer;
      color: color(secondary-gray-4);
    }
  }

  &__title {
    @include fontBold20;
  }
}
</style>
