<template>
  <Teleport to="body">
    <div
      v-show="show"
      :class="b(true, { offset, 'without-padding': withoutPadding })"
      @click="closeDialog"
    >
      <div
        :class="b('inner', { view })"
        :style="`--modal-max-width: ${maxWidth}; --modal-max-height: ${maxHeight}; --modal-min-height: ${minHeight};`"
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
            }),
            containerClassName,
          ]"
          :style="{ borderRadius: props.borderRadius }"
          @click.stop
        >
          <div v-if="withIconBack" :class="b('back')">
            <UiIcon
              :name="IconName.ARROW_RIGHT"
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
              <UiIcon
                :name="IconName.CLEAR"
                width="16"
                height="16"
                @click="closeDialog"
              />
            </ClientOnly>
          </div>

          <div v-if="$slots.header || title" :class="b('header')">
            <div v-if="title" :class="b('title')">
              {{ title }}
            </div>
            <slot name="header" />
          </div>

          <div
            :class="
              b('content', {
                'has-title': Boolean(title),
                'without-max-height': contentMaxHeightNone,
              })
            "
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
import { watch, PropType, onMounted, onBeforeUnmount } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import {
  defaultFullscreenOptions,
  FullscreenOptions,
  ModalDialogOffset,
} from '@/shared/ui/modal/dialog/model.ts';
import { lockBodyScroll, unlockBodyScroll } from '@/shared/lib/lock-scroll.ts';
import { ModalDialogViews } from '@/shared/ui/modal/dialog/model';

const props = defineProps({
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
  /**
   * Максимальная ширина модалки
   */
  maxWidth: {
    type: String,
    default: '700px',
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
  view: {
    type: String as PropType<ModalDialogViews>,
    default: ModalDialogViews.PRIMARY,
  },
  withoutPadding: {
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
  background-color: color(black-dark, 0.5);
  height: 100dvh;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1000;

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
    top: 16px;
    right: 14px;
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
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;

    &--view--info {
      top: auto;
      left: 0;
      right: 0;
      bottom: 0;

      @include tablet {
        left: auto;
        top: auto;
        bottom: 40px;
        right: 40px;
      }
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

    &--view--info {
      height: fit-content;
      margin: 0;
      border-radius: 20px 20px 0 0 !important;
      min-width: 100vw;

      @include tablet {
        border-radius: 20px !important;
        min-width: auto;
        width: fit-content;
      }
    }
  }

  &__content {
    @include scrollbar;

    flex: 1;
    max-height: var(--modal-max-height, 100vh);
    min-height: var(--modal-min-height, 20px);
    overflow-y: auto;
    margin-top: 10px;

    &--has-title {
      padding-top: 20px;
    }

    &--without-max-height {
      max-height: unset;
    }
  }

  &__footer {
    flex: 0 0 auto;
    overflow: hidden;
    z-index: 2;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__container {
      border-radius: 20px;

      &--fullscreen-mobile {
        border-radius: 0;

        @include tablet {
          border-radius: 20px;
        }
      }

      &--view {
        &--order-cancel {
          border-radius: unset !important;
          display: flex;
          align-items: center;
          justify-content: center;

          @include small-desktop {
            align-items: start;
            padding: 40px;
            border-radius: 25px !important;
          }

          .#{$block} {
            &__header {
              text-align: center;
              @include small-desktop {
                padding: 18px 0 0;
                margin: 0 0 25px;
              }
            }

            &__title {
              @include fontH4;

              @include small-desktop {
                @include fontBoldH4;
                margin-top: unset;
                width: max-content;
              }
            }

            &__content--has-title {
              flex: unset;

              @include small-desktop {
                padding: unset;
              }
            }

            &__footer {
              display: flex;
              gap: 20px;
              @include small-desktop {
                padding: unset;
                gap: 50px;
              }
            }
          }
        }
      }

      &--fullscreen-mobile-tablet {
        border-radius: 0;

        @include desktop {
          border-radius: 20px;
        }
      }

      &--view {
        &--secondary {
          padding-top: 40px;
          max-width: unset;
          width: 100%;
          border-radius: 0;
          margin-top: 0;

          @include tablet {
            padding: 40px;
            width: 50%;
            height: 80vh;
            border-radius: 25px;
          }

          .#{$block} {
            &__content {
              &--has-title {
                padding: 0;
              }
            }

            &__title {
              padding: 0 16px;

              @include tablet {
                @include fontH2;
                margin: 0 0 25px 0;
                padding: 0;
              }
            }

            &__close {
              top: 40px !important;

              @include tablet {
                top: 16px !important;
              }
            }
          }
        }
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__container {
      &--view {
        &--order-cancel {
          border-radius: unset !important;
          display: flex;
          align-items: center;
          justify-content: center;

          @include small-desktop {
            align-items: start;
          }

          .#{$block} {
            &__header {
              text-align: center;
              @include small-desktop {
                padding: 20px 30px 0 25px;
                text-align: start;
              }
            }

            &__title {
              @include fontH4;

              @include small-desktop {
                @include fontMedH1Little;
                line-height: 44px;
                padding-top: 10px;
              }
            }

            &__content--has-title {
              flex: unset;

              @include small-desktop {
                padding: 0;
                margin: 10px 0 10px 24px;
                min-height: unset;
              }
            }

            &__footer {
              display: flex;
              gap: 20px;
              @include small-desktop {
                gap: 50px;
                padding: 10px 30px 20px 25px;
              }
            }
          }
        }
      }
    }
  }
}
</style>
