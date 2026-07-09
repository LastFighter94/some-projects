<template>
  <div
    :class="[b({ selected, disabled }), `ui-tab-catalog--${variant}`]"
    @click="onClickTab"
  >
    <p v-if="text" :class="b('text')">{{ text }}</p>
    <p v-if="count" :class="b('count')">+{{ count }}</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { TabCatalogProps, TabCatalogEmits } from './model';
import { TAB_CATALOG_DEFAULTS } from './model';

const props = withDefaults(
  defineProps<TabCatalogProps>(),
  TAB_CATALOG_DEFAULTS,
);

const emit = defineEmits<TabCatalogEmits>();

function onClickTab() {
  if (props.disabled) return;
  emit('update:selected', !props.selected);
}

const { b } = useStyle('ui-tab-catalog');
</script>

<style scoped lang="scss">
$block: 'ui-tab-catalog';

.#{$block} {
  border-radius: 50px;
  background: color(white-tab);
  width: max-content;
  transition: 0.2s;

  @include hover {
    background-color: color(ice-moon);
  }

  &__text {
    color: color(shadow-plum);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
    }
  }

  &--product-tab {
    padding: 7px 12px;

    .#{$block}__text {
      font-size: 14px;
      line-height: 140%;

      @include small-desktop {
        font-size: 16px;
      }
    }
  }

  &--catalog-tab {
    padding: 6px 8px;

    .#{$block}__text {
      font-size: 14px;

      @include small-desktop {
        font-size: 12px;
      }
    }
  }

  &--with-count {
    .#{$block}__count {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: unset;
      width: 28px;
      height: 28px;
      border-radius: 50px;
      background-color: color(white-tab);
      color: color(shadow-plum);
      font-size: 12px;
      font-weight: 500;
      line-height: 130%;
      transition: 0.2s;

      @include hover {
        background-color: color(ice-moon);
      }
    }
  }

  &--disabled {
    pointer-events: none;
    opacity: 0.5;
  }

  &--selected {
    background-color: color(soft-amethyst);
    .#{$block}__text {
      color: color(white);
    }

    @include hover {
      background-color: color(soft-amethyst);
    }
  }
}
</style>
