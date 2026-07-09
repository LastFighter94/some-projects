<template>
  <div :class="b('')">
    <div
      v-for="(option, index) in options"
      :key="index"
      :class="b('option', { active: activeOption === option })"
      @click="selectOption(option)"
    >
      {{ option }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('options-header');

defineProps<{
  options?: string[];
  activeOption: string;
}>();

const emit = defineEmits(['update:active-option']);

function selectOption(option: string) {
  emit('update:active-option', option);
}
</script>

<style lang="scss">
$block: 'options-header';

.#{$block} {
  margin-bottom: 28px;
  display: flex;
  gap: 5px;
  max-width: 100%;
  overflow: auto;

  // для скрытия скролла
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */

  ::-webkit-scrollbar {
    display: none; /* Chrome, Safari */
  }

  &__option {
    display: flex;
    height: 42px;
    padding: 10px 20px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    border-radius: 40px;
    background-color: color('white-tab');
    white-space: nowrap;
    cursor: pointer;

    @include tablet {
      font-size: 14px;
    }

    &--active {
      background-color: color('grey-tab');
      color: color('white');
    }
  }
}
</style>
