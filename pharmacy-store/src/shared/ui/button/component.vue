<template>
  <div :class="b()">
    <button
      type="button"
      :disabled="type === 'disabled' && true"
      :class="[
        type === 'base' && b('base'),
        type === 'outlined' && b('outlined'),
        type === 'disabled' && b('disabled'),
        fullWidth && b('fullwidth'),
      ]"
    >
      <slot />
    </button>
  </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';

defineProps({
  title: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'base',
  },
  fullWidth: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('ui-button');
</script>
<style lang="scss">
.ui-button {
  &__base {
    cursor: pointer;
    padding: 12px 24px;
    color: color(white-light);
    background-color: color(raiden-blue);
    border: solid 2px color(raiden-blue);
    border-radius: 100px;
    transition:
      background-color 0.3s,
      border 0.3s;

    @include hover {
      border: solid 2px color(primary-hover);
      background-color: color(primary-hover);
    }
  }

  &__disabled {
    cursor: pointer;
    padding: 12px 24px;
    color: color(white-light);
    background-color: color(grey-dark-silver);
    border: solid 2px color(grey-dark-silver);
    border-radius: 100px;
  }

  &__outlined {
    cursor: pointer;
    padding: 12px 24px;
    color: color(raiden-blue);
    background-color: color(white-light);
    border: solid 2px color(raiden-blue);
    border-radius: 100px;
    transition:
      color 0.3s,
      border 0.3s;

    @include hover {
      color: color(primary-hover);
      border: solid 2px color(primary-hover);
    }
  }

  &__fullwidth {
    width: 100%;
  }
}
</style>
