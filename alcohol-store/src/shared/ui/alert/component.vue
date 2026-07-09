<template>
  <div :class="b({ danger })">
    <SvgIcon v-if="icon" :class="b('icon')" name="checkmark" />
    <SvgIcon v-if="danger" :class="b('icon')" name="warningCircle" />
    <p :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import type { IAlertProps } from '~/shared/ui/alert/model';

withDefaults(defineProps<IAlertProps>(), {
  danger: false,
  icon: false,
});
const { b } = useStyle('ui-alert');
</script>

<style scoped lang="scss">
$block: 'ui-alert';
.#{$block} {
  display: flex;
  align-items: center;
  gap: 8px;
  width: max-content;
  padding: 12px 20px;
  border-radius: 16px;
  background: color(white);
  box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);

  &--danger {
    background-color: color(pale-lavender);
  }

  &__text {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }
}
</style>
