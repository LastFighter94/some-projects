<template>
  <div :class="b()">
    <div :class="b('box')">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';

const { b } = useStyle('auth-layout');
</script>

<style scoped lang="scss">
.auth-layout {
  width: 100%;
  height: 100vh;
  background: url('/images/auth-bg.jpg') no-repeat;
  background-size: cover;

  &__box {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: color('white');
    border-radius: 20px;
    padding: 44px 20px;
    width: calc(100% - 30px);
    max-width: 470px;
    box-sizing: border-box;
  }
}
</style>
