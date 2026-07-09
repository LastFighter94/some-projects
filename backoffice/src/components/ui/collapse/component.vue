<template>
  <div
    :class="b({
      'is-open': isActive,
      view,
    })"
  >
    <div
      :class="b('label')"
      @click="onClickToggle"
    >
      <span :class="b('text')">
        <uiIcon
          v-if="icon"
          :name="icon"
          :size="20"
          :class="b('before-icon')"
        />

        {{ label }}
      </span>

      <uiIcon
        name="chevron-right"
        :class="b('icon', {
          rotated: isActive,
        })"
        :size="20"
      />
    </div>

    <div
      :class="b('content', {
        'is-open': isActive,
      })"
      :style="noPadding ? { padding: 0 } : {}"
    >
      <div :class="b('content-inner')"><slot /></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { UiCollapseView } from './model';

const props = defineProps({
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Иконка
   */
  icon: {
    type: String,
    default: '',
  },

  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<UiCollapseView>,
    validator: (val: UiCollapseView) => Object.values(UiCollapseView).includes(val),
    default: UiCollapseView.primary,
  },

  forceShow: {
    type: Boolean,
    default: false,
  },

  noPadding: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('ui-collapse');

const isActive = ref(props.forceShow);

function onClickToggle() {
  isActive.value = !isActive.value;
}
</script>

<style scoped lang="scss">
$block: "ui-collapse";

.#{$block} {
  transition: background-color 0.25s ease-out;

  &__label {
    display: flex;
    justify-content: space-between;
    cursor: pointer;
    transition: opacity 0.25s;
    user-select: none;

    @include hover {
      opacity: 0.7;
    }
  }

  &__icon {
    transition: transform 0.25s;

    &--rotated {
      transform: rotate(90deg);
    }
  }

  &__text {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
  }

  &__before-icon {
    flex: 0 0 auto;
    margin-right: 5px;
  }

  &__content {
    margin-top: 8px;
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.25s ease-out;

    &--is-open {
      grid-template-rows: 1fr;
    }
  }

  &__content-inner {
    overflow: hidden;
  }

  &--view {
    &--primary {
      &.#{$block}--is-open {
        background-color: color('primary-blue', 0.06);
      }

      .#{$block}__label {
        @include fontSemi18;
        padding: 16px 0;
      }
    }

    &--secondary {
      .#{$block}__label {
        @include fontSemi14;

        padding: 24px 0;
      }
    }

    &--tertiary {
      .#{$block}__label {
        @include fontSemi18;
        padding: 16px 24px;
        background-color: color('secondary-gray-1');
        border: 1px solid color('secondary-gray-2');
        border-radius: 8px;
      }

      .#{$block}__content {
        margin-top: 0;
        border-radius: 0px 0px 8px 8px;
      }

      &.#{$block}--is-open {
        .#{$block}__label {
          border-radius: 8px 8px 0px 0px;
        }

        .#{$block}__content {
          padding: 24px;
          border: 1px solid color('secondary-gray-2');
          border-top: none;
        }
      }
    }

    &--fourth {
      .#{$block}__label {
        padding: 10px 0;
        background-color: color('secondary-gray-1');
        border: 1px solid color('secondary-gray-2');
        justify-content: center;
      }

      .#{$block}__text {
        margin-right: 16px;
      }

      .#{$block}__content {
        margin-top: 0;
        border-radius: 0px 0px 8px 8px;
      }

      .#{$block}__icon {
        transform: rotate(90deg);

        &--rotated {
          transform: rotate(-90deg);
        }
      }
    }

    &--fifth {
      .#{$block}__label {
        @include fontSemi16;
        padding: 8px 0;
      }
    }
  }
}
</style>
