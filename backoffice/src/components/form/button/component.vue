<template>
  <button
    :class="b({
      view,
      color,
      block,
      size,
      gaps,
      disabled: Boolean(disabled),
      'disable-click': Boolean(disabled && !canClickOnDisabled),
      'is-loading': isLoading,
      'is-icon-right': isIconRight,
      'is-only-icon': !$slots.default,
    })"
    ref="buttonRef"
    type="button"
    :data-selenium-id="dataSeleniumId"
    v-bind="testAttributes.block"
    :disabled="disabled && !canClickOnDisabled"
    @click="onButtonClicked"
  >
    <ui-loader v-if="isLoading" :is-success="isSuccess" :class="b('loader')" />

    <ui-icon
      v-if="icon"
      :name="icon"
      :size="20"
      :class="b('icon')"
      v-bind="testAttributes.icon"
    />

    <slot />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { PropType } from 'vue';
import { FormButtonColors, FormButtonGaps, FormButtonSizes, FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { COMPONENT_NAME, testAttributes } from '@/components/form/button/test-attributes.ts';
import { uiLoader } from '@/components/ui/loader';
import { uiIcon } from '@/components/ui/icon';

const props = defineProps({
  /**
     * Задисейблить
     */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
     * На всю ширину
     */
  block: {
    type: Boolean,
    default: false,
  },
  /**
     * Варианты отображения
     */
  view: {
    type: String as PropType<FormButtonViews>,
    validator: (val: FormButtonViews) => Object.values(FormButtonViews).includes(val),
    default: FormButtonViews.primary,
  },
  /**
     * Варианты отображения
     */
  color: {
    type: String as PropType<FormButtonColors>,
    validator: (val: FormButtonColors) => Object.values(FormButtonColors).includes(val),
    default: FormButtonColors.blue,
  },
  /**
     * Варианты отступов
     */
  gaps: {
    type: String as PropType<FormButtonGaps>,
    validator: (val: FormButtonGaps) => Object.values(FormButtonGaps).includes(val),
    default: FormButtonGaps.small,
  },
  /**
   * Размер
   */
  size: {
    type: String as PropType<FormButtonSizes>,
    validator: (val: FormButtonSizes) => Object.values(FormButtonSizes).includes(val),
    default: FormButtonSizes.medium,
  },
  /**
     * Наименование иконки https://heroicons.com/solid
     */
  icon: {
    type: String,
    default: undefined,
  },
  /**
     * Иконка справа
     */
  isIconRight: {
    type: Boolean,
    default: false,
  },
  /**
     * Лоадер
     */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
     * Лоадер успешный
     */
  isSuccess: {
    type: Boolean,
    default: false,
  },
  /**
   * Клики будут работать даже если кнопка задисейблена
   */
  canClickOnDisabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

const { b } = useStyle(COMPONENT_NAME);

const buttonRef = ref<HTMLButtonElement | null>(null);

let intervalDisabled: number | undefined;

function onButtonClicked() {
  // запустим анимацию того что кнопка недоступна
  if (props.disabled && buttonRef.value) {
    window.clearTimeout(intervalDisabled);
    buttonRef.value.classList.add(b('animate-shake'));

    intervalDisabled = window.setTimeout(() => {
      if (buttonRef.value) {
        buttonRef.value.classList.remove(b('animate-shake'));
      }
    }, 600);
  }
}
</script>

<style scoped lang="scss">
$block: 'form-button';

.#{$block} {
  @include fontSemi16;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  user-select: none;
  font-family: inherit;
  position: relative;
  white-space: nowrap;

  --base-color: var(--color-primary-blue);
  --hover-color: var(--color-tertiary-hover);
  --pressed-color: var(--color-tertiary-pressed);
  --disabled-color: var(--color-disabled);
  --disabled-text-color: rgba(var(--base-color), 0.5);

  &--color {
    &--blue {
      --base-color: var(--color-primary-blue);
      --hover-color: var(--color-tertiary-hover);
      --pressed-color: var(--color-tertiary-pressed);
      --disabled-color: var(--color-disabled);
    }

    &--black {
      --base-color: var(--color-primary-black);
      --hover-color: var(--color-primary-black);
      --pressed-color: var(--color-primary-black);
      --disabled-color: var(--color-secondary-gray-2);
    }

    &--red {
      --base-color: var(--color-secondary-red);
      --hover-color: var(--color-tertiary-hover-destroy);
      --pressed-color: var(--color-tertiary-pressed-destroy);
      --disabled-color: var(--color-disabled-red);
      --disabled-text-color: rgb(var(--color-white));
    }
  }

  &--size {
    &--medium {
      @include fontSemi16;
      height: 48px;
    }

    &--small {
      @include fontSemi14;
      height: 36px;
    }
  }

  &--block {
    width: 100%;
  }

  &--disable-click {
    pointer-events: none;
  }

  &--is-loading {
    color: transparent;
    cursor: default;
    pointer-events: none;
  }

  &--gaps {
    &--small {
      padding: 0 20px;
    }

    &--medium {
      padding: 0 32px;
    }

    &--large {
      padding: 0 72px;
    }
  }

  &--view {
    &--primary {
      color: color("white");
      background-color: rgb(var(--base-color));
      transition: background-color 0.25s, box-shadow 0.25s;

      @include hover {
        box-shadow: 0 2px 6px 0 rgba(var(--base-color), 0.4);
        background-color: rgb(var(--hover-color));
      }

      @include active {
        background-color: rgb(var(--pressed-color));
      }

      &.#{$block} {
        &--disabled {
          color: var(--disabled-text-color);
          background-color: rgb(var(--disabled-color));

          .#{$block} {
            &__loader {
              color: rgb(var(--base-color));
            }
          }
        }

        &--is-loading {
          color: transparent;
        }
      }

      .#{$block} {
        &__loader {
          color: color('white');
        }
      }
    }

    &--secondary,
    &--tertiary {
      color: rgb(var(--base-color));
      background-color: color('white');
      border: 1px solid rgb(var(--base-color));
      transition: border-color 0.25s, color 0.25s, box-shadow 0.25s, background-color 0.25s;

      @include hover {
        color: rgb(var(--hover-color));
        box-shadow: 0 2px 6px 0 rgba(var(--base-color), 0.4);
        border-color: rgb(var(--hover-color));
      }

      @include active {
        color: rgb(var(--pressed-color));
        border-color: rgb(var(--pressed-color));
      }

      &.#{$block} {
        &--disabled {
          border-color: color(secondary-gray-2);
          background-color: color(secondary-gray-1);
          color: color(secondary-gray-3);
        }

        &--is-loading {
          color: transparent;
        }
      }
    }

    &--tertiary {
      border: 1px solid color(secondary-gray-3);
      color: color("black");

      @include active {
        color: color("white");
        background-color: rgb(var(--pressed-color));
      }

      &.#{$block} {
        &--disabled {
          border-color: color(secondary-gray-2, 0.5);
          background-color: color('white');
          color: rgb(var(--base-color), 0.5);
        }

        &--is-loading {
          color: transparent;
        }
      }
    }

    &--clean {
      appearance: none;
      padding: 0;
      background-color: transparent;
    }
  }

  &--is-icon-right {
    flex-direction: row-reverse;

    & .#{$block} {
      &__icon {
        margin-right: 0;
        margin-left: 8px;
      }
    }
  }

  &--is-only-icon {
    padding: 0px 13px;

    & .#{$block} {
      &__icon {
        margin-right: 0;
      }
    }
  }

  &__icon {
    position: relative;
    top: 0;
    margin-right: 8px;

    &--only-icon {
      margin-right: 0;
    }
  }

  &__loader {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    color: rgb(var(--base-color));
  }

  &__animate-shake {
    animation: shake 0.5s;
  }
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }
  10%, 30%, 50%, 70%, 90% {
    transform: translateX(-10px);
  }
  20%, 40%, 60%, 80% {
    transform: translateX(10px)
  }
}
</style>
