<template>
  <Teleport to="body">
    <div
      v-show="show"
      :class="
        b(true, {
          offset,
          'without-padding': withoutPadding,
          'dark-opacity': darkOpacity,
          'transparent-background': transparentBackground,
        })
      "
      @click="closeDialog"
    >
      <div
        :class="b('inner', { view })"
        :style="`--modal-max-width: ${maxWidth}; --modal-min-height: ${minHeight};`"
      >
        <div
          :class="[
            b('container', {
              'fullscreen-mobile': Boolean(
                isFullscreen.mobile && !isFullscreen.tablet,
              ),
              'fullscreen-mobile-tablet': Boolean(
                isFullscreen.mobile && isFullscreen.tablet,
              ),
              view,
              'with-height': withHeight,
            }),
            containerClassName,
          ]"
          @click.stop
        >
          <div v-if="withIconBack" :class="b('back')">
            <SvgIcon
              name="arrowRight"
              width="16"
              height="16"
              @click="closeDialog"
            />
          </div>

          <div
            :class="b('close', { 'is-icon-back': withIconBack })"
            :style="{ top: iconCloseTop, right: iconCloseRight }"
          >
            <ClientOnly>
              <ButtonCircle
                v-if="buttonCircle"
                :icon="'exit'"
                :class="b('icon', { view })"
                @click="closeDialog"
              />

              <template v-if="!customExit">
                <SvgIcon
                  v-if="!buttonCircle"
                  :name="'exit'"
                  width="24"
                  height="24"
                  @click="closeDialog"
                />
              </template>

              <div :class="b('custom-exit')">
                <slot name="custom-exit" />
              </div>
            </ClientOnly>
          </div>

          <div v-if="$slots.header || title" :class="b('header')">
            <div v-if="title" :class="b('title')">
              {{ title }}
            </div>
            <slot name="header" />
          </div>

          <div
            :class="[
              b('content', {
                'has-title': Boolean(title),
                'without-max-height': contentMaxHeightNone,
                noCenterContent: props.noCenterContent,
                view,
                'grid-content': gridContent,
                'mobile-display-center': mobileDisplayCenter,
                'inherit-bg-container': inheritBgContainer,
                'clean-content': cleanContent,
              }),
              contentClassName,
            ]"
          >
            <slot name="content" />
          </div>

          <div v-if="$slots.footer" :class="b('footer')">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, type PropType, onMounted, onBeforeUnmount } from 'vue';
import {
  defaultFullscreenOptions,
  type FullscreenOptions,
  ModalDialogOffset,
} from '@/shared/ui/modal/dialog/model';
import { lockBodyScroll, unlockBodyScroll } from '~/shared/lib/lock-scroll';
import { ModalDialogViews } from '@/shared/ui/modal/dialog/model';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { useStyle } from '~/shared/lib/style';

const props = defineProps({
  noCenterContent: {
    type: Boolean,
    default: false,
  },
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
  customExit: {
    type: Boolean,
    default: false,
  },
  /**
   * Максимальная ширина модалки
   */
  maxWidth: {
    type: String,
    default: '900px',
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
    default: 'calc(100dvh - 50px)',
  },
  /**
   * Заголовок модалки
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * Место иконки с верху
   */
  iconCloseTop: {
    type: String,
    default: '16px',
  },

  /**
   * Место иконки с права
   */

  iconCloseRight: {
    type: String,
    default: '14px',
  },

  /**
   * С иконкой назад
   */

  withIconBack: {
    type: Boolean,
    default: false,
  },

  darkOpacity: {
    type: Boolean,
    default: false,
  },

  inheritBgContainer: {
    type: Boolean,
    default: false,
  },

  transparentBackground: {
    type: Boolean,
    default: false,
  },

  /**
   * бордер радиус для контейнера
   */

  borderRadius: {
    type: String,
    default: '20px',
  },
  /**
   * Для моб версии или таблета растянуть на весь экран { mobile: true, tablet: true }
   */
  isFullscreen: {
    type: Object as PropType<FullscreenOptions>,
    default: defaultFullscreenOptions,
  },
  /**
   * Padding внутри контейнера
   */
  offset: {
    type: String as PropType<ModalDialogOffset>,
    default: ModalDialogOffset.none,
    validate: (value: ModalDialogOffset) =>
      Object.values(ModalDialogOffset).includes(value),
  },

  /**
   * Без максимальной высоты
   */

  contentMaxHeightNone: {
    type: Boolean,
    default: false,
  },

  /**
   * Класс для контейнера
   */
  containerClassName: {
    type: String,
    default: '',
  },
  contentClassName: {
    type: String,
    default: '',
  },
  view: {
    type: String as PropType<ModalDialogViews>,
    default: ModalDialogViews.PRIMARY,
  },
  withoutPadding: {
    type: Boolean,
    default: false,
  },
  gridContent: {
    type: Boolean,
    default: false,
  },
  withHeight: {
    type: Boolean,
    default: false,
  },
  mobileDisplayCenter: {
    type: Boolean,
    default: false,
  },
  buttonCircle: {
    type: Boolean,
    default: false,
  },
  /**
   * Очистить контент от любых отступов, flex и иного
   */
  cleanContent: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['update:show', 'close']);

watch(
  () => props.show,
  (value) => {
    if (value) {
      onOpen();
    } else {
      onClose();
    }
  },
);

const { b } = useStyle('ui-modal-dialog');

function closeDialog() {
  if (props.customExit) return;

  onClose();
  emit('update:show', false);
  emit('close');
}

onMounted(() => {
  if (props.show) {
    onOpen();
  }
});

onBeforeUnmount(() => {
  onClose();
});

function onOpen() {
  lockBodyScroll();
}

function onClose() {
  unlockBodyScroll();
}

defineExpose({ closeDialog });
</script>

<style scoped lang="scss">
$block: 'ui-modal-dialog';

.#{$block} {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: color(dark-grey);
  height: 100dvh;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 10000;

  &--dark-opacity {
    background-color: color('dark-secondary-grey');
  }

  &--transparent-background {
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(10px);
  }

  &--offset {
    &--medium {
      .#{$block} {
        &__header,
        &__content,
        &__footer {
          padding: 0 16px 16px 16px;

          @include tablet {
            padding: 0 24px 24px 24px;
          }

          @include desktop {
            padding: 0 40px 40px 40px;
          }
        }
      }
    }
  }

  &--without-padding {
    .#{$block} {
      &__header,
      &__content,
      &__footer {
        padding: 0;
        margin: 0;

        @include tablet {
          padding: 0;
          margin: 0;
        }

        @include desktop {
          padding: 0;
          margin: 0;
        }
      }
    }
  }

  &__header {
    flex: 0 0 auto;
  }

  &__title {
    font-size: 20px;
    font-weight: 700;
    margin-top: 11px;

    @include tablet {
      margin-top: 19px;
    }

    @include desktop {
      font-size: 24px;
    }
  }

  &__close {
    position: absolute;
    top: 20px;
    right: 20px;
    color: color(black-dark, 0.8);
    transition: color 0.25s;
    z-index: 2;

    &--is-icon-back {
      display: none;

      @include tablet {
        display: block;
      }
    }

    @include tablet {
      top: 26px;
      right: 24px;
    }

    @include hover {
      cursor: pointer;
      color: color(black-dark, 0.5);
    }
  }

  &__back {
    position: absolute;
    top: 25px;
    left: 20px;
    transform: rotate(180deg);

    @include tablet {
      display: none;
    }
  }

  &__inner {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 10002;
    display: flex;
    justify-content: center;
    align-items: flex-end;

    @include tablet {
      align-items: center;
    }

    &--view-tertiary {
      max-height: unset;
    }
  }

  &__container {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    width: calc(100% - 40px);
    max-width: var(--modal-max-width);
    margin: 20px;
    box-sizing: border-box;
    background-color: color(white-light);
    overflow: hidden;
    position: relative;

    &--fullscreen-mobile {
      height: 100dvh;
      width: 100vw;
      max-width: 100vw;

      @include tablet {
        height: auto;
        width: calc(100% - 40px);
        max-width: var(--modal-max-width);
      }
    }

    &--with-height {
      height: 88vh;

      @include small-desktop {
        height: unset;
      }
    }

    &--view--primary {
      width: 100%;
      margin: 0;
      border-radius: 0;

      @include tablet {
        border-radius: 20px;
      }
    }

    &--view--secondary {
      width: 100%;
      margin: 0;
      border-radius: 0;

      @include tablet {
        border-radius: 20px;
      }
    }

    &--view--tertiary {
      width: 100%;
      height: 100%;
      margin: 0;
      border-radius: 0;

      @include tablet {
        border-radius: 20px;
        height: unset;
      }
    }

    &--fullscreen-mobile-tablet {
      height: 100dvh;
      width: 100vw;
      max-width: 100vw;

      @include desktop {
        width: calc(100% - 40px);
        height: auto;
        max-width: var(--modal-max-width);
      }
    }
  }

  &__content {
    @include scrollbar;

    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    max-height: var(--modal-max-height, 100vh);
    min-height: var(--modal-min-height, 20px);
    overflow-y: auto;
    padding: 20px;
    background-color: color(white);
    border-radius: 24px 24px 0 0;

    &--inherit-bg-container {
      background-color: rgba(0, 0, 0, 0);
    }

    &--noCenterContent {
      align-items: start;
      justify-content: start;
    }

    @include tablet {
      border-radius: 24px;
    }

    &--has-title {
      padding-top: 20px;
    }

    &--without-max-height {
      max-height: unset;
    }

    &--grid-content {
      display: grid;
      gap: 16px;
      grid-template-columns: 1fr;

      @include small-desktop {
        display: flex;
      }
    }

    &--mobile-display-center {
      display: flex;
      align-items: center !important;
      justify-content: center !important;
      padding: unset;
    }

    &--view--secondary {
      justify-content: start;

      @include tablet {
        justify-content: center;
        padding: 24px;
      }
    }

    &--view--tertiary {
      border-radius: 0;
      justify-content: unset;
      align-items: flex-start;

      @include small-desktop {
        padding: 24px;
      }
    }

    &--clean-content {
      display: block;
      padding: 0;
      border-radius: 0;
    }
  }

  &__footer {
    flex: 0 0 auto;
    overflow: hidden;
    z-index: 2;
  }

  &__custom-exit {
  }
}
</style>
