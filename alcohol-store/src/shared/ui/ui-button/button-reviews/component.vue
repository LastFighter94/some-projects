<template>
  <div :class="b(true)">
    <SvgIcon v-if="withIcon" name="arrowLeft" />

    Мои отзывы
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps({
  withIcon: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('button-reviews');
</script>

<style lang="scss" scoped>
$block: button-reviews;

.#{$block} {
  display: inline-flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  font-family: Manrope, serif;
  font-size: 28px;
  font-style: normal;
  font-weight: 700;
  line-height: 120%;
  color: color('dark-violet');
}
</style>
