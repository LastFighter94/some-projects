<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)" @click="showOnMap">
    <PharmacyLogo width="30" height="30" :logo="pharmacy.brand?.logoUrl" />
    <div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
      <div v-if="isGzTheme" :class="b('city-name')">
        {{ cityStore.activeCityName }}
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

      <div v-if="isDefaultTheme" :class="b('description')">
        {{ getPharmacyName }}, {{ cityStore.activeCityName }}
      </div>

      <UiIcon
        v-if="isGzTheme"
        :key="`icon-favorite-${String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)}`"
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

      <FormButton
        v-if="isFeedbackPage"
        :class="b('button')"
        :style-type="ButtonStyle.BORDER"
        @click="selectPharmacy"
      >
        {{ $t('ui.select.select') }}
      </FormButton>

      <FormButton
        v-else
        :class="b('button')"
        :style-type="ButtonStyle.BORDER"
        @click="routeToPharmacy(pharmacy.id)"
      >
        {{ $t('ui.select.moreDetailed') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import { useFavoriteStore } from '@/entities/favorite/store';
import { ILocalStore } from '@/entities/stores/model';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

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

const favoriteStore = useFavoriteStore();
const cityStore = useCityStore();
const getPharmacyName = isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';

const routeToPharmacy = (id: string) => {
  navigateTo(routerPath.aptekiId(id));
};

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy(props.pharmacy);
};

const selectPharmacy = () => {
  emits('selectPharmacy', props.pharmacy);
};

const showOnMap = () => {
  emits('showOnMap', props.pharmacy);
};

const emits = defineEmits(['showOnMap', 'selectPharmacy']);

const { b } = useStyle('pharmacy-list-item');
</script>

<style scoped lang="scss">
$block: pharmacy-list-item;

.#{$block} {
  background: color(white-light);
  margin-bottom: 10px;

  &__top-text {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 0;
  }

  &__address-city {
    color: color(mine-shaft);
  }

  &__pharmacy-logo,
  &__icon-favorite {
    flex-shrink: 0;
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 6px;
  }

  &__metro-dot {
    @include fontBoldSmall;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__description {
    @include fontCapture;
    color: color(grey-nobel);
    margin-bottom: 4px;
  }

  &__button {
    @include fontBoldCapture;
  }
}

.#{$block}--theme--gz {
  position: relative;
  display: flex;
  gap: 14px;
  padding: 10px 80px 20px 10px;
  min-height: 103px;

  .#{$block} {
    &__address-city {
      @include fontBoldRegular;
      line-height: 1.2rem;
    }

    &__metro,
    &__city-name {
      @include fontSmall;
      line-height: normal;
      margin-top: 4px;
    }

    &__button {
      position: absolute;
      border-color: color(grey-dark-silver);
      color: color(grey-dim);
      float: right;
      right: 10px;
      bottom: 10px;
    }

    &__icon-favorite {
      position: absolute;
      right: 10px;
      top: 10px;
      color: color(lava);
      cursor: pointer;

      @include hover {
        opacity: 0.7;
      }
    }

    &__metro-dot {
      width: 12px;
      height: 12px;
      margin-right: 4px;
    }
  }
}

.#{$block}--theme--366 {
  padding: 16px;

  .#{$block} {
    &__address-city {
      @include fontRegH4;
    }

    &__metro {
      @include fontRegH4;
    }

    &__button {
      border-color: color(grey-dark-silver);
      color: color(grey-dim);
    }

    &__metro-dot {
      width: 20px;
      height: 20px;
    }
  }
}
</style>
