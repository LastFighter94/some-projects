<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <UiIcon
      :name="IconName.CLOSE"
      width="12"
      height="12"
      :class="b('close')"
      @click="$emit('closePopup')"
    />
    <h2 :class="b('title')">{{ pharmacy.name }}</h2>

    <div :class="b('address')">
      {{ pharmacy.address }}
    </div>

    <div v-if="pharmacy.metroName" :class="b('city')">
      <span
        :class="b('city-dot')"
        :style="`background-color: #${pharmacy.metroColor}`"
      >
        {{ isGzTheme ? '' : 'M' }}
      </span>
      <p :class="b('city-name')">{{ pharmacy.metroName }}</p>
    </div>

    <div :class="b('schedule')">
      <UiIcon
        width="20"
        height="20"
        :name="IconName.CLOCK"
        :class="b('schedule-icon')"
      />
      {{ pharmacy.workTime }}
    </div>

    <div :class="b('phone')">
      {{ pharmacy.phone }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { PharmacyInfoItem } from '@/entities/product/model';

defineEmits(['closePopup']);

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
});

const { b } = useStyle('product-popup');
</script>

<style scoped lang="scss">
$block: product-popup;

.#{$block} {
  position: absolute;
  background: #fff;
  box-shadow: 0 1px 5px #999;
  border-radius: 10px;
  color: black;
  padding: 10px 15px;
  width: 250px;
  display: flex;
  flex-direction: column;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);

  &__city {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 4px;
  }

  &__close {
    position: absolute;
    right: 10px;
    top: 10px;
    color: color(grey-nobel);
    cursor: pointer;

    @include hover {
      color: color(primary);
    }
  }

  &__description {
    color: color(grey-nobel);
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    margin-bottom: 8px;
  }

  &__title {
    @include fontBoldRegular;
    color: color(mine-shaft);
    margin-bottom: 8px;
  }

  &__address {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-bottom: 8px;
    line-height: 1.2;
  }

  &__city-dot {
    border-radius: 100%;
  }

  &__schedule {
    display: flex;
    align-items: center;
    gap: 2px;
    color: color(primary);
    margin-bottom: 8px;
  }

  &__schedule-icon {
    color: color(primary);
  }

  &__phone {
    color: color(grey-nobel);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__city-dot {
      width: 8px;
      height: 8px;
    }
  }
}

.#{$block}--theme--366 {
  padding: 20px;
  width: 280px;

  .#{$block} {
    &__schedule {
      @include fontCapture;
      color: color(shamrock);
    }

    &__schedule-icon {
      color: color(shamrock);
    }

    &__phone {
      @include fontCapture;
    }

    &__address {
      @include fontCapture;
    }

    &__city {
      margin-bottom: 14px;
    }

    &__city-dot {
      @include fontBoldSmall;
      color: white;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
</style>
