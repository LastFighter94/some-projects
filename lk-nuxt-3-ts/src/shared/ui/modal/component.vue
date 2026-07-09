<template>
  <Teleport to="body">
    <div v-if="modelValue" :class="b()">
      <div
        :class="b('overlay', { isFirstOverlay: props.isFirstOverlay })"
        @click="emit('closeAll')"
      />

      <div :class="b('panel')">
        <div :class="b('back-logic')">
          <button :class="b('back')" type="button" @click="close">
            <SvgIcon
              name="svgArrowLeft"
              width="26px"
              height="26px"
              @click="close"
            />
          </button>

          <button :class="b('close')" type="button" @click="emit('closeAll')">
            ✕
          </button>
        </div>

        <div v-if="hasHeader" :class="b('title-slot')">
          <div :class="b('title')"><slot name="title" /></div>
          <div :class="b('sub-title')"><slot name="subTitle" /></div>
        </div>

        <div :class="b('content')">
          <slot name="content" />
        </div>

        <div v-if="hasButtons" :class="b('footer')">
          <slot name="buttons" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const props = defineProps<{
  modelValue: boolean;
  isFirstOverlay?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'closeAll'): void;
}>();

const close = () => {
  emit('update:modelValue', false);
};

const { b } = useStyle('ui-modal-window');

const slots = useSlots();

const hasTitleSlot = computed(() => !!slots.title);
const hasSubTitleSlot = computed(() => !!slots.subTitle);
const hasButtons = computed(() => !!slots.buttons);

const hasHeader = computed(() => hasTitleSlot.value || hasSubTitleSlot.value);
</script>

<style scoped lang="scss">
$block: 'ui-modal-window';

.#{$block} {
  position: fixed;
  inset: 0;
  z-index: 1000;

  &__overlay {
    position: absolute;
    inset: 0;

    &--isFirstOverlay {
      background: rgba(38, 38, 38, 0.4);
      backdrop-filter: blur(4px);
    }
  }

  &__panel {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 16px;
    border-top-right-radius: 24px;
    border-top-left-radius: 24px;
    position: absolute;
    background: color('white');
    width: 100%;
    right: 0;
    bottom: 0;
    left: 0;
    height: 100dvh;
    max-height: 723px;

    @include desktop {
      max-height: 100%;
      border-radius: 24px;
      top: 0;
      bottom: auto;
      right: 0;
      left: auto;
      padding-bottom: 0;
      height: 100%;
      width: 536px;
    }

    @include over-desktop {
      width: 776px;
      padding-bottom: 0;
    }
  }

  &__back-logic {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__back,
  &__close {
    display: flex;
    width: 44px;
    height: 44px;
    padding: 8px;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    border: none;
    box-shadow:
      0 8px 12px -2px rgba(31, 31, 31, 0.05),
      0 2px 12px -4px rgba(0, 0, 0, 0.05);
    background-color: color('white');
  }

  &__content {
    flex: 1;
    overflow-y: auto;
  }

  &__title {
    color: color('base-color');
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    font-family: 'HeadingNow', sans-serif;
  }

  &__sub-title {
    color: color('base-secondary');
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }

  &__footer {
    padding-top: $modalFooterTopPadding;
    padding-bottom: $modalFooterBottomPadding;
  }
}
</style>
