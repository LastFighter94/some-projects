<template>
  <div :class="b()">
    <span v-if="count" :class="b('count')">{{ count }}</span>
    <SvgIcon :name="icon" width="24px" height="24px" :class="b('icon')" />
    <p :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { SvgIcons } from '~/shared/ui/svg/model';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

defineProps<{
  text?: string;
  icon: keyof typeof SvgIcons;
  count?: number;
}>();

const { b } = useStyle('header-action-user');
</script>

<style scoped lang="scss">
$block: 'header-action-user';

.#{$block} {
  position: relative;
  width: max-content;
  display: flex;
  flex-direction: column;
  align-items: center;

  @include hover {
    .#{$block}__text,
    .#{$block}__icon {
      color: color(tect-pr);
    }
    .#{$block}__count {
      background-color: color(amethyst-purple);
    }
  }

  &__count,
  &__text,
  &__icon {
    transition: 0.2s;
  }

  &__count {
    position: absolute;
    top: -7px;
    right: 5px;
    z-index: 1;
    background-color: color(dark-grey);
    padding: 1px 5px;
    color: color(white);
    font-size: 10px;
    font-weight: 600;
    line-height: 130%;
    border-radius: 4px;
  }

  &__icon {
    color: color(dark-grey);
  }

  &__text {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }
}
</style>
