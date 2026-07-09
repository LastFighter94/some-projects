<template>
  <div :class="b('')">
    <SvgIcon :class="b('icon')" :name="icon" />

    <span>{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const { b } = useStyle('icon-with-text-chip');

defineProps<{
  text: string;
  icon: keyof typeof SvgIcons;
}>();
</script>

<style lang="scss">
$block: 'icon-with-text-chip';

.#{$block} {
  display: flex;
  padding: 4px 8px;
  align-items: center;
  gap: 4px;
  border-radius: 8px;
  border: 1px solid color('shadow-plum');
  width: fit-content;
  justify-content: center;
}
</style>
