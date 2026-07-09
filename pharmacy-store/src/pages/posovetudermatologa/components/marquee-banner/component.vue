<template>
  <div :class="b(true)">
    <div :class="b('container')">
      <div :class="b('content')">
        <p
          v-for="(item, key) in elementCount"
          :key="key"
          :class="b('text', { 'have-sup': withSupAsterisk })"
        >
          {{ text }}<sup v-if="withSupAsterisk">*</sup>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

defineProps({
  text: {
    type: String,
    required: true,
  },
  elementCount: {
    type: Number,
    default: 20,
  },
  withSupAsterisk: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('marquee');
</script>

<style scoped lang="scss">
$block: 'marquee';

.#{$block} {
  &__container {
    display: flex;
    align-items: center;
    width: 100%;
    height: 58px;
    overflow: hidden;
    background: linear-gradient(
      90deg,
      rgba(255, 131, 0, 1) 0%,
      rgba(255, 195, 0, 1) 50%
    );
    position: relative;

    @include tablet {
      height: 72px;
      margin-top: 40px;
    }
  }

  &__content {
    display: flex;
    align-items: center;
    white-space: nowrap;
    animation: marquee 10s linear infinite;
    width: 100%;
    gap: 50px;
  }

  @keyframes marquee {
    0% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(-100%);
    }
  }

  &__text {
    padding-top: 18px;
    font-size: 75px;
    font-family: 'DearJoe', sans-serif;
    width: max-content;
    color: color(white-light);
    letter-spacing: 8px;

    @include tablet {
      font-size: 70px;
      padding-top: 20px;
    }

    &--have-sup {
      padding-top: 0;
    }
  }
}
</style>
