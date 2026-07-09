<template>
  <div :class="b(true, { full, collapsed: noCollapseOnDesktop })">
    <div
      :class="b('header', { status: isOpen ? 'opened' : 'closed' })"
      @click="toggle"
    >
      <slot name="header" />
      <UiIcon
        v-if="customIcon"
        :class="b('header-icon')"
        :name="customIcon"
        width="24"
        height="24"
        :style="{ transform: isOpen ? 'rotate(0)' : 'rotate(180deg)' }"
      />
      <UiIcon
        v-else-if="isGz"
        :class="[b('header-icon'), { 'red-icon': iconIsRed }]"
        :name="IconName.ARROW_TOP_GZ"
        :width="iconIsRed ? '14' : '10'"
        :height="iconIsRed ? '14' : '7'"
        :style="{ transform: isOpen ? 'rotate(0)' : 'rotate(180deg)' }"
      />
      <UiIcon
        v-else-if="isArrowVisible && !isGz && !customIcon"
        :class="b('header-icon')"
        :name="IconName.ARROW_TOP_366"
        width="24"
        height="24"
        :style="{ transform: isOpen ? 'rotate(0)' : 'rotate(180deg)' }"
      />
    </div>
    <transition name="accordion">
      <div
        v-show="isOpen || (noCollapseOnDesktop && !isPseudoMobile())"
        ref="body"
        :class="b('body')"
      >
        <slot />
      </div>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import { PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { isPseudoMobile } from '@/shared/lib/browser';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { THEME } from '@/shared/lib/theme';

const props = defineProps({
  isDefaultOpen: {
    type: Boolean,
    default: true,
  },
  customIcon: {
    type: [String, null] as PropType<IconName | null>,
    default: null,
  },
  full: {
    type: Boolean,
    default: false,
  },
  isArrowVisible: {
    type: Boolean,
    default: true,
  },
  iconIsRed: {
    type: Boolean,
    default: false,
  },
  noCollapseOnDesktop: {
    type: Boolean,
    default: false,
  },
});
const {
  public: { theme },
} = useRuntimeConfig();

const isOpen = ref(props.isDefaultOpen);
const body = ref<HTMLElement | null>(null);

const toggle = () => {
  isOpen.value = !isOpen.value;
};

const isGz = theme === THEME.GZ;
const { b } = useStyle('ui-accordion');
</script>

<style lang="scss" scoped>
$block: ui-accordion;
.#{$block} {
  width: 100%;

  @include tablet {
    &--collapsed {
      .#{$block} {
        &__header-icon {
          display: none;
        }
      }
    }
  }

  @include small-desktop {
    max-width: 400px;

    &--full {
      max-width: 100%;
    }
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    padding: 12px 8px;
    border-radius: 4px;
  }

  &__header-icon {
    min-width: 10px;
    transition: 0.3s;
  }

  .red-icon {
    color: color(lava);
  }

  &__body {
    padding: 0 16px 10px 16px;
    transition: height 0.3s ease;
    overflow: hidden;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__header {
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__header {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }
  }
}

.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.3s ease-in-out;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
}

.accordion-enter-to,
.accordion-leave-from {
  max-height: 1000px;
}
</style>
