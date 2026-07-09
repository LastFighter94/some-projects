<template>
  <div :class="b()">
    <div :class="b('info')">
      <p :class="b('name')">{{ marker?.name }}</p>
      <p v-if="marker?.rating" :class="b('rate')">
        <SvgIcon :class="b('icon-star')" name="star20" /> {{ marker?.rating }}
      </p>
    </div>
    <p :class="b('schedule')">
      {{ marker?.schedule?.name }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { type MarkerData } from '~/pages/about-us/components/map-popup/model';
import { useStyle } from '~/shared/lib/style';

interface Props {
  marker?: MarkerData | null;
}

defineProps<Props>();

const { b } = useStyle('about-us-map-popup');
</script>

<style scoped lang="scss">
$block: 'about-us-map-popup';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 16px;
  background-color: color(white);
  border-radius: 16px;
  width: 213px;
  box-shadow: 0 4px 13px 2px rgba(0, 0, 0, 0.11);
  position: absolute;
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;

  &__info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__name {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__icon-star {
    margin-right: 4px;
  }

  &__schedule {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
