<template>
  <div :class="b('')" :style="{ '--width': iconSize }">
    <span v-for="(fill, i) in starFills" :key="i" :class="b('star')">
      <SvgIcon
        name="star20"
        :class="b('star-base')"
        :width="iconSize"
        :height="iconSize"
      />
      <span :class="b('star-fill')" :style="{ width: `${fill}%` }">
        <SvgIcon
          name="star20"
          :class="b('star-top')"
          :width="iconSize"
          :height="iconSize"
        />
      </span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const props = withDefaults(
  defineProps<{
    rating?: number | string;
    iconSize?: string;
  }>(),
  { rating: 4.5, iconSize: undefined },
);

const maxStars = 5;

// всегда возвращаем строку с px
const iconSize = computed(() => {
  const size = props.iconSize ?? '14px';
  return /^\d+$/.test(size) ? `${size}px` : size;
});

const ratingNum = computed(() => {
  const num =
    typeof props.rating === 'string'
      ? parseFloat(props.rating.replace(',', '.'))
      : Number(props.rating);
  return Math.max(0, Math.min(maxStars, Number.isNaN(num) ? 0 : num));
});

const starFills = computed(() =>
  Array.from({ length: maxStars }, (_, i) => {
    const diff = ratingNum.value - i;
    if (diff >= 1) return 100;
    if (diff <= 0) return 0;
    return Math.round(diff * 100);
  }),
);

const { b } = useStyle('stars-fill');
</script>

<style scoped lang="scss">
$block: 'stars-fill';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 4px;

  &__star {
    position: relative;
    width: var(--width);
    height: var(--width);
    display: inline-block;
  }

  &__star-base {
    color: color(low-violet);
    position: absolute;
    inset: 0;
  }

  &__star-fill {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    overflow: hidden;
  }

  &__star-top {
    color: color(amethyst-purple);
    position: absolute;
    inset: 0;
  }
}
</style>
