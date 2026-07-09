<template>
  <component
    :is="tag"
    v-bind="dynamicProps"
    :class="[b(), `ui-chip--${variant}`]"
  >
    <SvgIcon
      v-if="iconName"
      :name="iconName"
      :width="iconWidth"
      :height="iconHeight"
    />
    {{ text }}
  </component>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { useStyle } from '~/shared/lib/style.ts';
import type { CustomChipVariants } from './model.ts';

const { b } = useStyle('ui-chip');

const props = withDefaults(
  defineProps<{
    text: string;
    iconName?: keyof typeof SvgIcons;
    variant?: CustomChipVariants;
    link?: RouteLocationRaw;
    iconWidth?: string;
    iconHeight?: string;
  }>(),
  {
    variant: 'primary',
    link: undefined,
    iconName: undefined,
    iconWidth: undefined,
    iconHeight: undefined,
  },
);

const NuxtLink = resolveComponent('NuxtLink');

const tag = computed(() => {
  if (props.link) {
    return typeof NuxtLink === 'string' ? 'a' : NuxtLink;
  }

  return 'div';
});
const dynamicProps = computed(() => {
  if (props.link) {
    if (typeof NuxtLink === 'string') {
      return typeof props.link === 'string' ? { href: props.link } : null;
    }

    return { to: props.link };
  }

  return null;
});
</script>

<style scoped lang="scss">
$block: ui-chip;

.#{$block} {
  display: inline-flex;
  align-items: center;
  column-gap: 8px;
  cursor: pointer;
  text-decoration: none;
}

.#{$block}--primary {
  padding: 8px 12px;
  border-radius: 32px;
  color: color(shadow-plum);
  background-color: color(white-tab);

  @include font(bodyMed);
}
</style>
