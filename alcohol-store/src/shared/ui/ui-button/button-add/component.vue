<template>
  <div :class="b(true)">
    <SvgIcon name="svgPlus" />
    <span :class="b('desktop')">{{ name }}</span>
    <span :class="b('mobile')">{{ name ?? mobileName }}</span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

withDefaults(
  defineProps<{
    name?: string;
    mobileName?: string;
  }>(),
  {
    name: 'Добавить адрес',
    mobileName: undefined,
  },
);

const { b } = useStyle('button-add');
</script>

<style lang="scss" scoped>
$block: button-add;

.#{$block} {
  display: flex;
  //width: 343px;
  padding: 13px 24px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: color('amethyst-purple');
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 130%;
  border-radius: 40px;
  border: 1px dashed color('amethyst-purple');

  @include hover {
    color: color('bluebell');
  }

  @include tablet {
    //width: 620px;
    font-size: 16px;
    line-height: 140%; /* 22.4px */
  }

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }
}
</style>
