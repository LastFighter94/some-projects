<template>
  <div
    :class="[
      b(true, { icon: clear, active }),
      variant ? `ui-filter--${variant}` : '',
    ]"
    :style="chipStyle"
  >
    <p v-if="label" :class="b('text', { active })">{{ label }}</p>
    <span v-if="count && !withBrackets" :class="b('count')">{{ count }}</span>
    <span v-if="count && withBrackets" :class="b('count')">({{ count }})</span>
    <component
      :is="SvgIcons.remove"
      v-if="clear"
      :class="b('image')"
      @click="emitRemove($event)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiChipEvents, type ChipVariants } from './model.ts';
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model';

const emit = defineEmits<{
  (e: UiChipEvents.removeChip, event: MouseEvent): void;
}>();

const props = withDefaults(
  defineProps<{
    label?: string;
    clear?: boolean;
    count?: string;
    paddingTop?: string;
    paddingBottom?: string;
    paddingLeft?: string;
    paddingRight?: string;
    withBrackets?: boolean;
    variant?: ChipVariants;
    active?: boolean;
  }>(),
  {
    label: '',
    clear: false,
    withBrackets: true,
    count: '',
    paddingTop: '10px',
    paddingBottom: '10px',
    paddingLeft: '16px',
    paddingRight: '16px',
    variant: undefined,
    active: false,
  },
);

const chipStyle = computed(() => ({
  paddingTop: props.paddingTop,
  paddingBottom: props.paddingBottom,
  paddingLeft: props.paddingLeft,
  paddingRight: props.paddingRight,
}));

const emitRemove = (event: MouseEvent) => {
  emit(UiChipEvents.removeChip, event);
};

const { b } = useStyle('ui-filter');
</script>

<style scoped lang="scss">
$block: 'ui-filter';

.#{$block} {
  display: inline-flex;
  align-items: center;
  column-gap: 6px;
  width: max-content;
  padding: 10px 16px;
  min-height: 22px;
  border-radius: 40px;
  background: color(white-tab);

  @include hover {
    .#{$block}__text {
      color: color(amethyst-purple);
    }
  }

  &__image {
    cursor: pointer;
    width: 20px;
    min-width: 20px;
    margin: 0;
  }

  &__text,
  &__count {
    font-size: 14px;
    font-weight: 500;
  }

  &__text {
    word-break: break-word;
    color: color(text-pr);
    transition: color 0.2s;
  }

  &__count {
    color: color(dark-grey);
  }
}

.#{$block}--icon {
  .#{$block}__image {
    margin-left: 6px;
  }
}

.#{$block}--primary {
  display: flex;
  align-items: center;
  background-color: color(ghost-lavender);
  border-radius: 19px;

  .#{$block}__image {
    margin: 0;
    width: 16px;
    height: 16px;
    color: color(dark-violet);
  }

  .#{$block}__image {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}

.#{$block}--active {
  background-color: color(ghost-lavender);
}

.#{$block}__text--active {
  color: color(amethyst-purple);
}
</style>
