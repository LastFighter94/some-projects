<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('title')">
      <UiIcon
        v-if="isGzTheme"
        :key="
          String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)
            ? 'fav'
            : 'unfav'
        "
        :class="b('icon-heart')"
        width="20"
        height="20"
        :is-filled="false"
        :name="
          String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)
            ? IconName.HEART
            : IconName.HEART_V2
        "
        @click="toggleFavoritePharmacy(pharmacy)"
      />
      <PharmacyLogo :logo="pharmacy?.brand?.logoUrl" width="26" height="26" />
      <NuxtLink
        :to="routerPath.aptekiId(pharmacy.id)"
        :class="b('pharmacy-name-link')"
      >
        <p>{{ pharmacy.name }}</p>
      </NuxtLink>
    </div>

    <p :class="b('address')">{{ pharmacy.address }}</p>

    <template v-if="pharmacy.metros?.length">
      <div
        v-for="metro in pharmacy.metros"
        :key="metro.name"
        :class="b('metro')"
      >
        <span
          v-if="metro.color && isDefaultTheme"
          :class="b('metro-dot')"
          :style="`background-color: #${metro.color}`"
        >
          M
        </span>
        {{ metro.name }}
      </div>
    </template>

    <p :class="b('schedule')">{{ getPharmacyWorkTime }}</p>

    <FormButton
      :class="b('button')"
      :style-type="ButtonStyle.BORDER"
      @click="routeToPharmacy(pharmacy.id)"
    >
      {{ $t('ui.select.moreDetailed') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormButton, ButtonStyle } from '@/shared/ui/form/button';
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
});

const favoriteStore = useFavoriteStore();

const routeToPharmacy = (id: string) => {
  navigateTo(routerPath.aptekiId(id));
};

const getPharmacyWorkTime = computed(() => {
  return props.pharmacy.schedule?.name === '24ч'
    ? 'Круглисуточно'
    : props.pharmacy.schedule?.name;
});
const toggleFavoritePharmacy = (pharmacy: ILocalStore) => {
  favoriteStore.toggleFavoritePharmacy(pharmacy);
};

const { b } = useStyle('card-item');
</script>

<style scoped lang="scss">
$block: card-item;

.#{$block} {
  background: color(white-light);
  padding: 15px 10px;
  border-top: 1px solid color(grey-concrete);

  &__title {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__pharmacy-name-link {
    @include fontRegH4;
    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__address,
  &__schedule,
  &__phone {
    @include fontCapture;
    color: color(grey-nobel);
  }

  &__schedule {
    max-width: 160px;
  }

  &__address {
    margin-bottom: 5px;
  }

  &__phone {
    margin-bottom: 10px;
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
    gap: 4px;
    margin-bottom: 5px;
  }
}

.#{$block}--theme--gz {
  margin: 5px;

  .#{$block} {
    &__metro-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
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
