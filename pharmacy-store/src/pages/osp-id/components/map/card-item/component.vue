<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div v-if="pharmacy.address" :class="b('address')">
      {{ pharmacy.address }}
    </div>

    <div v-if="pharmacy.metroName" :class="b('metro')">
      <span
        v-if="pharmacy.metroColor"
        :class="b('metro-dot')"
        :style="`background-color: #${pharmacy.metroColor}`"
      >
        {{ isGzTheme ? '' : 'M' }}
      </span>
      {{ pharmacy.metroName }}
    </div>

    <div :class="b('city')">
      {{ getPharmacyName }}, {{ cityStore.activeCityName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { PharmacyInfoItem } from '@/entities/product/model';
import { useCityStore } from '@/entities/city/store';

const cityStore = useCityStore();
const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
});

defineEmits(['showOnMap']);

const getPharmacyName = isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';

const { b } = useStyle('osp-card-item');
</script>

<style scoped lang="scss">
$block: osp-card-item;

.#{$block} {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px;
  background: color(white-light);
  border-radius: 6px;
  gap: 8px;
  margin-bottom: 8px;

  &__address {
    @include fontMedRegular;
    display: flex;
    gap: 6px;
  }

  &__metro {
    @include fontMedRegular;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__city {
    @include fontCapture;
    color: color(dim-666666);
  }

  &__metro-dot {
    border-radius: 50%;
  }
}

.#{$block}--theme--gz {
  gap: 0;

  .#{$block} {
    &__metro-dot {
      width: 8px;
      height: 8px;
    }

    &__address {
      @include fontRegular17;
      line-height: normal;
    }

    &__city {
      @include fontCapture;
      color: color(grey-nobel);
      margin-top: 10px;
    }

    &__metro {
      @include fontReg19;
      line-height: 24px;
      margin-top: 5px;
    }

    &__metro-dot {
      width: 12px;
      height: 12px;
      margin-right: 4px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__metro-dot {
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
