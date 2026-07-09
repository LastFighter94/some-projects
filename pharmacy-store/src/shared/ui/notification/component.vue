<template>
  <Transition name="open-notification">
    <div v-if="text" :class="b()">
      <UiIcon
        :name="IconName.INFO_ERROR"
        type="solid"
        width="24"
        height="24"
        :class="b('icon')"
      />
      <div :class="b('text')" v-html="text" />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';

defineProps({
  text: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('ui-notification');
</script>

<style lang="scss" scoped>
$block: 'ui-notification';

.#{$block} {
  z-index: 9999;
  background: rgba(33, 33, 33, 0.9);
  border-radius: 8px;
  padding: 8px 9px 8px 16px;
  display: flex;
  gap: 12px;
  position: fixed;
  min-width: 320px;
  max-width: 380px;
  bottom: 20px;
  right: 20px;

  &__icon {
    color: color(pink-main);
    flex-shrink: 0;
  }

  &__text {
    color: color(white-light);
  }
}

.open-notification-enter-active,
.open-notification-leave-active {
  transition: opacity 0.3s ease;
}

.open-notification-enter-from,
.open-notification-leave-to {
  opacity: 0;
}

.open-notification-enter-to,
.open-notification-leave-from {
  opacity: 1;
}
</style>
