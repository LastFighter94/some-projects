<template>
  <Transition name="open-notification" :class="b(true)">
    <div v-if="isModalOpened" :class="b('notification')">
      <span>Товар добавлен в корзину</span>
      <NuxtLink :to="routerPath.checkout()">
        <FormButton>В Корзину</FormButton>
      </NuxtLink>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { routerPath } from '@/router';
import { FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';

defineProps({
  isModalOpened: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('notification-alert');
</script>

<style scoped lang="scss">
$block: 'notification-alert';

.#{$block} {
  &__notification {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
    padding: 8px 8px 8px 16px;
    background-color: rgba(33, 33, 33, 0.9);
    color: color(white-light);
    border-radius: 10px;
    @include fontCapture(19px);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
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
