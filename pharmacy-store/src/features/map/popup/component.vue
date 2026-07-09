<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <UiIcon
      :name="IconName.CLOSE"
      width="12"
      height="12"
      :class="b('close')"
      @click="$emit('closePopup')"
    />

    <div :class="b('title-container')">
      <MapBrandImage :name="pharmacy.name" />
      <h2 :class="b('title')">{{ pharmacy.name }}</h2>
    </div>

    <div :class="b('title-container')">
      <UiIcon
        v-if="isGzTheme"
        :class="b('icon-favorite')"
        :name="
          String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)
            ? IconName.HEART
            : IconName.HEART_V2
        "
        :is-filled="false"
        width="24"
        height="24"
        @click="toggleFavoritePharmacy"
      />
      <div :class="b('address')">
        {{ pharmacy.address }}
      </div>
    </div>

    <template v-if="pharmacy.metros?.length">
      <div
        v-for="metro in pharmacy.metros"
        :key="metro.name"
        :class="b('metro')"
      >
        <span
          v-if="metro.color"
          :class="b('metro-dot')"
          :style="`background-color: #${metro.color}`"
        >
          <span v-if="isDefaultTheme">M</span>
        </span>
        {{ metro.name }}
      </div>
    </template>

    <div :class="b('schedule')">
      <UiIcon
        v-if="isGzTheme"
        width="20"
        height="20"
        :name="IconName.CLOCK"
        :class="b('schedule-icon')"
      />
      {{ getPharmacyHoursDisplay }}
    </div>

    <div v-if="isGzTheme" :class="b('phone')">
      {{ pharmacy.phone }}
    </div>

    <FormButton
      v-if="isDefaultTheme && !isFeedbackPage"
      :class="b('button')"
      @click="routeToPharmacy(pharmacy.id)"
    >
      {{ $t('ui.select.moreDetailed') }}
    </FormButton>

    <FormButton
      v-if="isFeedbackPage"
      :class="b('select-button')"
      @click="selectPharmacy"
    >
      {{ $t('ui.select.select') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { routerPath } from '@/router';
import { ILocalStore } from '@/entities/stores/model';
import { MapBrandImage } from '@/features/map/brand-image';

const { t } = useI18n();

const emits = defineEmits(['closePopup', 'selectPharmacy']);

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const favoriteStore = useFavoriteStore();

const props = defineProps({
  pharmacy: {
    type: Object as PropType<ILocalStore>,
    default: () => {},
  },
  isFeedbackPage: {
    type: Boolean,
    default: false,
  },
});

const routeToPharmacy = (id: string) => {
  navigateTo(routerPath.aptekiId(id));
};

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy(props.pharmacy);
};

const selectPharmacy = () => {
  emits('selectPharmacy', props.pharmacy);
};
const getPharmacyHoursDisplay = computed(() => {
  return props.pharmacy?.schedule?.is24Hour
    ? t('map.dayAndNight')
    : props.pharmacy?.schedule?.name;
});
const { b } = useStyle('favorite-pharmacy-popup');
</script>

<style scoped lang="scss">
$block: favorite-pharmacy-popup;

.#{$block} {
  position: absolute;
  background: #fff;
  box-shadow: 0 1px 5px #999;
  border-radius: 10px;
  color: black;
  width: 280px;
  display: flex;
  flex-direction: column;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);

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

  &__title-container {
    display: flex;
    gap: 4px;
  }

  &__title {
    @include fontBoldRegular;
    color: color(mine-shaft);
  }

  &__address {
    @include fontCapture;
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__metro {
    @include fontCapture;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 12px;
  }

  &__metro-dot {
    @include fontBoldSmall;
    color: white;
    width: 20px;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__schedule {
    @include fontCapture;
    margin-bottom: 12px;
  }

  &__button {
    @include fontBoldCapture;
  }

  &__select-button {
    width: 120px;
    height: 40px;
    margin-top: 10px;
  }
}

.#{$block}--theme--gz {
  padding: 10px;

  .#{$block} {
    &__schedule {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(primary);
      margin: 8px 0;
    }

    &__schedule-icon {
      color: color(primary);
    }

    &__phone {
      @include fontCapture;
      color: color(grey-nobel);
    }

    &__title {
      margin-bottom: 4px;
      padding-right: 14px;
    }

    &__icon-favorite {
      color: color(lava);
      cursor: pointer;

      @include hover {
        opacity: 0.7;
      }
    }

    &__metro-dot {
      width: 12px;
      height: 12px;
      margin: 0 4px 0 6px;
    }
  }
}

.#{$block}--theme--366 {
  padding: 20px;

  .#{$block} {
    &__title {
      margin-bottom: 10px;
    }

    &__metro-dot {
      width: 20px;
      height: 20px;
    }
  }
}
</style>
