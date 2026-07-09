<template>
  <div :class="b('wrapper')">
    <div :class="b('content')">
      <!-- Слот под картинку / квадрат / что угодно -->
      <div v-if="$slots.media" :class="b('media')">
        <slot name="media" />
      </div>

      <!-- Текстовый блок -->
      <div :class="b('sub-text-block')">
        <h2>{{ title }}</h2>
        <p v-if="description" :class="b('little-text')">
          {{ description }}
        </p>
      </div>

      <!-- Слот под кнопку -->
      <div v-if="$slots.action">
        <slot name="action" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

defineProps<{
  title: string;
  description?: string;
}>();

const { b } = useStyle('big-notes-ui-logic');
</script>

<style scoped lang="scss">
$block: 'big-notes-ui-logic';

.#{$block} {
  &__content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__sub-text-block {
    width: 240px;
    max-width: 240px;
    display: flex;
    align-items: center;
    flex-direction: column;

    @include tablet {
      width: 380px;
      max-width: 380px;
    }
  }

  &__media {
    margin-bottom: 24px;
  }

  &__sub-text-block {
    text-align: center;
    margin-bottom: 16px;
    word-break: break-word;

    > h2 {
      display: inline-block;
      max-width: 300px;
    }

    > p {
      display: inline-block;
      max-width: 360px;
    }
  }

  &__little-text {
    color: color('base-secondary');
    font-size: 14px;
    font-weight: 400;
    line-height: 140%;
    letter-spacing: 0.12px;
  }
}
</style>
