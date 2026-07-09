<template>
  <button :class="b(true)" type="button">
    <SvgIcon v-if="!!icon" :name="icon" />
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps({
  icon: {
    type: String as PropType<keyof typeof SvgIcons>,
    default: undefined,
  },
});

const { b } = useStyle('button-square');
</script>

<style lang="scss" scoped>
$block: button-square;

.#{$block} {
  display: flex;
  width: 48px;
  height: 48px;
  padding: 12px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 12px;
  background-color: color('white');
  color: color('amethyst-purple');
  border: 0;
  box-shadow: 0px 4px 13px 2px rgba(62, 0, 137, 0.11);

  @include hover {
    background-color: color('ghost-lavender');
  }
}
</style>
