<template>
  <div :class="[b(), `ui-app-bar--${variant}`]">
    <SvgIcon name="arrowBack" :class="b('back')" @click="onNavigateBack" />
    <p :class="b('title')">{{ text }}</p>
    <span v-if="count" :class="b('count')">{{ count }}</span>
    <SvgIcon name="exit" :class="b('close')" />
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import type { AppBarTypes } from '~/shared/ui/app-bar/model';

withDefaults(
  defineProps<{
    text: string;
    count?: number;
    variant?: AppBarTypes;
  }>(),
  {
    variant: 'default',
    count: undefined,
  },
);

const emit = defineEmits<{
  (event: 'navigateBack'): void;
}>();

function onNavigateBack() {
  emit('navigateBack');
}

const { b } = useStyle('ui-app-bar');
</script>

<style scoped lang="scss">
$block: 'ui-app-bar';

.#{$block} {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;

  &__title {
    font-weight: 600;
    font-size: 18px;
  }

  &__count {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 20px;
    height: 20px;
    padding: 1px 3px 3px 3px;
    margin-left: 8px;
    background-color: color(amethyst-purple);
    color: color(white);
    border-radius: 4px;
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__back {
    position: absolute;
    top: 50%;
    left: 10px;
    transform: translate(-50%, -50%);
    border: none;
    background: none;
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 500;
    padding: 0;
    margin-bottom: 12px;
    text-align: left;
  }

  &__close {
    display: none;
  }

  &--with-close {
    display: flex;
    justify-content: space-between;

    .#{$block}__back {
      display: none;
    }

    .#{$block}__close {
      display: block;
    }

    .#{$block}__title {
      color: color(text-pr);
      font-size: 22px;
      font-weight: 700;
      line-height: 120%;
    }
  }
}
</style>
