<template>
  <transition :name="name" :duration="400">
    <slot v-if="isShow" />
  </transition>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';

defineProps({
  isShow: {
    type: Boolean,
    default: false,
  },
  name: {
    type: String as PropType<UiAnimationNames>,
    validator: (val: UiAnimationNames) => Object.values(UiAnimationNames).includes(val),
    default: UiAnimationNames.opacity,
  },
});
</script>

<style scoped lang="scss">
$duration: 0.35s;

.opacity-enter-active,
.opacity-leave-active {
  transition: opacity $duration ease;
  animation-fill-mode: forwards;
}

.opacity-enter-from,
.opacity-leave-to {
  opacity: 0;
  animation-fill-mode: forwards;
}

// Animation bounce
.bounce-enter-active {
  animation: bounce-in $duration;
  animation-fill-mode: forwards;
}
.bounce-leave-active {
  animation: bounce-in $duration reverse;
  animation-fill-mode: forwards;
}
@keyframes bounce-in {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(1);
  }
}

// Animation down
.down-enter-active {
  animation: down-in 0.25s;
  animation-fill-mode: forwards;
}
.down-leave-active {
  animation: down-in 0.25s reverse;
  animation-fill-mode: forwards;
}
@keyframes down-in {
  0% {
    transform: translateY(-10px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

// Animation right
.right-enter-active {
  animation: right-in $duration;
  animation-fill-mode: forwards;
}
.right-leave-active {
  animation: right-in $duration reverse;
  animation-fill-mode: forwards;
}
@keyframes right-in {
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

// Animation left
.left-enter-active {
  animation: left-in $duration;
  animation-fill-mode: forwards;
}
.left-leave-active {
  animation: left-in $duration reverse;
  animation-fill-mode: forwards;
}
@keyframes left-in {
  0% {
    transform: translateX(-60px);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
