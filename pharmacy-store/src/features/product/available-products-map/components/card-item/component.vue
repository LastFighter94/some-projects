<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('top')">
      <p :class="b('top-text')">
        <img
          v-if="isGzTheme"
          :class="b('gz-logo')"
          src="/map/gz/gz-logo.jpg"
          alt="gz-logo"
        />
        {{ pharmacy.name }}
      </p>
      <div v-if="!isDefaultTheme" :class="b('top-navigation')">
        <UiIcon width="12" height="12" :name="IconName.NAVIGATION_GREY" />
        {{ pharmacy.distance }}м
      </div>
    </div>
    <div :class="b('center')">
      <div v-if="pharmacy.metroName" :class="b('city')">
        <span
          v-if="pharmacy.metroColor"
          :class="b('city-dot')"
          :style="`background-color: #${pharmacy.metroColor}`"
        />
        {{ pharmacy.metroName }}
      </div>
      <div :class="b('wrapper')">
        <UiIcon
          v-if="!isDefaultTheme"
          width="20"
          height="20"
          :name="IconName.LOCATION_GREY"
          :class="b('center-icon')"
        />
        <p :class="b('address')">{{ pharmacy.address }}</p>
      </div>
      <div :class="b('wrapper')">
        <UiIcon
          v-if="!isDefaultTheme"
          width="20"
          height="20"
          :name="IconName.CLOCK"
          :class="b('center-icon')"
        />
        <p :class="b('working-days')">{{ pharmacy.workTime }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { PharmacyInfoItem } from '@/entities/product/model';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
});

const { b } = useStyle('product-card-item');
</script>

<style scoped lang="scss">
$block: product-card-item;

.#{$block} {
  cursor: pointer;
  margin-bottom: 8px;

  &__address {
    margin: 4px 0;
  }
}

.#{$block}--theme--gz {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid color(grey-concrete);
  padding: 16px;

  @include small-desktop {
    background: color(white-light);
    border-radius: 6px;
  }

  .#{$block} {
    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 5px;
    }

    &__wrapper {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    &__top-navigation {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(grey-nobel);
      font-size: 14px;
      font-weight: 400;
      line-height: 16px;

      @include small-desktop {
        display: none;
      }
    }

    &__top-text {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    &__center-icon {
      color: color(grey-dark-silver);

      @include small-desktop {
        display: none;
      }
    }

    &__address {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    &__working-days {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__gz-logo {
      width: 26px;
      height: 26px;
      display: block;
    }
  }
}

.#{$block}--theme--366 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid color(grey-concrete);
  padding: 16px;
  background: color(white-light);

  @include small-desktop {
    border-radius: 6px;
  }

  .#{$block} {
    &__top {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    &__top-text {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    &__top-icon {
      color: color(primary);
    }

    &__address {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city {
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 215px;
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: color(secondary-hover);
    }

    &__working-days {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }
  }
}
</style>
