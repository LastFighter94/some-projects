<template>
  <div :class="b()">
    <SvgIcon :class="b('icon')" :name="icon" />
    <p :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  text: string;
  icon: keyof typeof SvgIcons;
}>();

const { b } = useStyle('ui-status');
</script>

<style scoped lang="scss">
$block: 'ui-status';

.#{$block} {
  display: flex;
  align-items: center;
  width: max-content;
  padding: 4px 10px;
  gap: 6px;
  border-radius: 10px;
  background: color(ghost-lavender);

  @include small-desktop {
    padding: 8px 12px;
  }

  &__text {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__icon {
    color: color(amethyst-purple);
  }
}
</style>
