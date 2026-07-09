<template>
  <div :class="b({ view })">
    <uiAnimation :is-show="showToast" :name="UiAnimationNames.right">
      <div :class="b('inner', { 'is-error': isError })">
        <formButton
          :view="FormButtonViews.clean"
          :class="b('close')"
          @click="close"
        >
          <uiIcon name="cross" />
        </formButton>

        <div v-if="view === UIToastViews.secondary" :class="b('icon')">
          <uiIcon
            :name="isError ? 'exclamation-circle' : 'check-circle'"
            :size="20"
            type="solid"
          />
        </div>

        <div :class="b('title')">
          {{ titleText }}
        </div>
        <div :class="b('desc')">
          {{ message }}
        </div>
      </div>
    </uiAnimation>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, PropType, ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { formButton } from '@/components/form/button';
import { uiAnimation } from '@/components/ui/animation';
import { UIToastEvents, UIToastViews } from '@/components/ui/toast/model.ts';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';
import { FormButtonViews } from '@/components/form/button/model.ts';

const emit = defineEmits(Object.values(UIToastEvents));

const props = defineProps({
  /**
   * Заголовок
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * Описание
   */
  message: {
    type: String,
    default: '',
  },
  /**
   * Это ошибка
   */
  isError: {
    type: Boolean,
    default: false,
  },
  /**
   * Время отображения в ms
   */
  showTimeout: {
    type: Number,
    default: 0,
  },
  /**
   * Вариант отображения
   */
  view: {
    type: String as PropType<UIToastViews>,
    validator: (val: UIToastViews) => Object.values(UIToastViews).includes(val),
    default: UIToastViews.primary,
  },
});

const { b } = useStyle('ui-toast');

const showToast = ref(false);

const timer = ref<number | undefined>(undefined);

const titleText = computed(() => {
  if (props.view === UIToastViews.primary && props.isError) {
    return `Error ${props.title}`;
  }

  return props.title;
});

onMounted(() => {
  window.setTimeout(() => {
    showToast.value = true;
  }, 50);

  if (props.showTimeout > 1000) {
    timer.value = window.setTimeout(() => {
      close();
    }, props.showTimeout);
  }
});

function close() {
  window.clearTimeout(timer.value);
  showToast.value = false;

  window.setTimeout(() => {
    emit(UIToastEvents.close);
  }, 300);
}
</script>

<style scoped lang="scss">
$block: 'ui-toast';

.#{$block} {
  display: block;

  &__inner {
    background-color: color(secondary-gray-2);
    padding: 15px;
    border-radius: 12px;
    box-shadow: 0 0 10px rgba(0,0,0, .12);
    color: color('primary-black');
    position: relative;

    &--is-error {
      background-color: color('white');
      color: color(tertiary-hover-destroy);
    }
  }

  &__close {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 16px;
    height: 16px;
    opacity: 0.6;
    transition: opacity 0.25s;
    color: color(primary-black);

    @include hover {
      opacity: 1;
    }
  }

  &__title {
    @include fontBold16;
  }

  &__desc {
    opacity: 0.9;
  }

  --text-color: var(--color-secondary-green);
  --bg-color: var(--color-tertiary-green);

  &--view--secondary {
    .#{$block} {
      &__inner {
        padding: 16px 20px;
        background-color: rgb(var(--bg-color));
        color: rgb(var(--text-color));
        display: flex;
        flex-direction: row;
        align-items: center;
        grid-column-gap: 6px;
        box-shadow: 0 0 10px rgba(0,0,0, .02);

        &--is-error {
          --text-color: var(--color-secondary-red);
          --bg-color: var(--color-tertiary-red);
        }
      }

      &__icon {
        flex: 0 0 auto;
      }

      &__title {
        flex: 1;
      }

      &__desc {
        display: none;
      }

      &__close {
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        color: rgb(var(--text-color));
        opacity: 1;
      }
    }
  }
}
</style>
