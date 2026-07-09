<template>
  <div :class="b('metro-info')">
    <SvgIcon
      :style="`color: ${office.metroColor ?? 'black'}`"
      :name="'svgMetro'"
      :width="'16px'"
      :height="'16px'"
    />
    {{ office.name }}
  </div>
  <p :class="b('address-info')">{{ office.address ?? '-' }}</p>

  <!-- // todo - dirty hack in server side - 22 - 20 -->
  <p :class="b('working-hours-info')">
    {{ office.workingHours.replace('22', '20') ?? '-' }}
  </p>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { PickupOffice } from '~/entities/dictionary/model';
import { SvgIcon } from '~/shared/ui/svg';

const { office } = defineProps<{
  office: PickupOffice;
}>();

const { b } = useStyle('metro-info-block');
</script>

<style lang="scss" scoped>
$block: 'metro-info-block';

.#{$block} {
  width: 100%;

  &__metro-info {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
    color: color('base-color');
  }

  &__address-info {
    color: color('base-color');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    max-width: 250px;

    @include tablet {
      max-width: 100%;
    }
  }

  &__working-hours-info {
    color: color('base-secondary');
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
  }
}
</style>
