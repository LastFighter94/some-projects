<template>
  <div :class="b({ selected })" @click="onClickTab">
    <p :class="b('text')">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const props = withDefaults(
  defineProps<{
    text: string;
    selected?: boolean;
  }>(),
  {
    selected: false,
  },
);

const emit = defineEmits<{
  (event: 'update:selected', value: boolean): void;
}>();

function onClickTab() {
  emit('update:selected', !props.selected);
}

const { b } = useStyle('ui-tab-filter');
</script>

<style scoped lang="scss">
$block: 'ui-tab-filter';

.#{$block} {
  width: max-content;
  padding: 10px 20px;
  border-radius: 90px;
  background: color(white-tab);
  transition: 0.2s;

  @include hover {
    background-color: color(ice-moon);
  }

  &__text {
    color: color(shadow-plum);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &--selected {
    background-color: color(grey-tab);

    @include hover {
      background-color: color(grey-tab);
    }

    .#{$block}__text {
      color: color(white);
    }
  }
}
</style>
