<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        <UiIcon
          v-if="isGzTheme"
          :key="favoriteStore.isFavoritePharmacy(pharmacy) ? 'fav' : 'unfav'"
          :class="b('icon-heart')"
          width="21"
          height="21"
          :is-filled="false"
          :name="
            favoriteStore.isFavoritePharmacy(pharmacy)
              ? IconName.HEART
              : IconName.HEART_V2
          "
          @click="toggleFavoritePharmacy(pharmacy)"
        />
        <PharmacyLogo width="30" height="30" :logo="pharmacy?.brand?.logoUrl" />
        <NuxtLink
          :to="routerPath.aptekiId(pharmacy.id)"
          :class="b('pharmacy-name-link')"
        >
          <p>{{ pharmacy.name }}</p>
        </NuxtLink>
      </div>
      <p :class="b('address-city')">
        {{ pharmacy.address }}
      </p>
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
    <div v-else :class="b('metro')" />

    <p :class="b('schedule')">
      {{ getPharmacyWorkTime }}
    </p>

    <div :class="b('button-container')">
      <FormButton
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
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormButton, ButtonStyle } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { routerPath } from '@/router';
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
});

const favoriteStore = useFavoriteStore();

const routeToPharmacy = (id: string) => {
  navigateTo(routerPath.aptekiId(id));
};

const toggleFavoritePharmacy = (pharmacy: ILocalStore) => {
  favoriteStore.toggleFavoritePharmacy(pharmacy);
};

const getPharmacyWorkTime = computed(() => {
  return props.pharmacy.schedule?.name === '24ч'
    ? 'Круглосуточно'
    : props.pharmacy.schedule?.name;
});

const { b } = useStyle('pharmacy-list-item');
</script>

<style scoped lang="scss">
$block: pharmacy-list-item;

.#{$block} {
  &__schedule {
    @include fontCapture;
    color: color(grey-nobel);
    max-width: 160px;
  }

  &__button {
    float: right;

    @include hover {
      color: color(secondary);
      border-color: color(secondary);
    }
  }

  &__address-city {
    @include fontCapture;
    color: color(grey-nobel);
  }

  &__pharmacy-name-link {
    @include fontRegH4;
    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__address-title {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.#{$block}--theme--gz {
  display: grid;
  padding: 22px 20px;
  grid-template-columns: 1.2fr 1.1fr 1.1fr 0.6fr;
  align-items: flex-start;
  gap: 20px;
  border-top: 1px solid color(grey-silver);
  border-bottom: 1px solid color(grey-silver);

  .#{$block} {
    &__address-city {
      padding-left: 26px;
    }

    &__icon-heart {
      color: color(lava);
      cursor: pointer;

      @include hover {
        opacity: 0.7;
      }
    }

    &__metro {
      @include fontRegular;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &__metro-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
  }
}

.#{$block}--theme--366 {
  display: grid;
  padding: 25px 20px;
  gap: 12px;
  grid-template-columns: 1.2fr 1.2fr 1.2fr 0.6fr;
  align-items: center;
  background: color(white-light);

  .#{$block} {
    &__button {
      max-width: 118px;
    }

    &__metro {
      display: flex;
      gap: 4px;
      align-items: center;
    }

    &__metro-dot {
      @include fontBoldSmall;
      color: white;
      width: 18px;
      height: 18px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }
}
</style>
