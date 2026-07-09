<template>
  <div :class="b({ selected: !!isSelected }, true)" @click="onToggle">
    <UiIcon
      v-if="isSelected"
      :class="b('icon')"
      :name="IconName.STAR"
      type="solid"
      width="16"
      height="16"
    />
    <UiIcon
      v-else
      :class="b('icon')"
      :name="IconName.STAR"
      width="20"
      height="20"
    />
    <span v-if="isDefaultTheme && !hideLabel" :class="b('text')">
      {{
        isSelected ? $t('product.card.inFavorite') : $t('product.card.favorite')
      }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useFavoriteStore } from '@/entities/favorite/store.ts';
import { GtmEventForCart } from '@/features/analytics/gtm';

const props = defineProps({
  url: {
    type: String,
    default: '',
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  hideLabel: {
    type: Boolean,
    default: false,
  },
});

const favoriteStore = useFavoriteStore();

const isSelected = computed(() => {
  return (
    favoriteStore.favoriteItems.productIds.includes(props.url) ||
    favoriteStore.favoriteItems.bundleIds.includes(props.url)
  );
});

const onToggle = () => {
  if (!props.url) {
    return;
  }

  favoriteStore.toggleFavorite(props.url, props.dataForAnalytics);
};

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('favorite-btn');
</script>

<style scoped lang="scss">
$block: 'favorite-btn';

.#{$block} {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.3s ease;

  &--theme--366 {
    gap: 4px;

    .#{$block}__icon {
      margin: 4px;
      color: color(grey-dark-silver);
    }

    .#{$block}__text {
      @include fontCapture;
      color: color(grey-dim);
      display: none;

      @include small-desktop {
        display: block;
        white-space: nowrap;
      }
    }

    &:hover .#{$block}__icon,
    &:hover .#{$block}__text {
      color: color(secondary);
    }
  }

  &--theme--gz {
    width: 28px;
    height: 28px;
    color: color(grey-nobel);
    background-color: color(alabaster);
    border-radius: 50%;

    @include hover {
      color: color(primary);
    }
  }

  &--selected {
    &.#{$block}--theme--366 {
      .#{$block}__icon,
      .#{$block}__text {
        color: color(secondary);
      }
    }

    &.#{$block}--theme--gz {
      color: color(primary);
    }
  }
}
</style>
