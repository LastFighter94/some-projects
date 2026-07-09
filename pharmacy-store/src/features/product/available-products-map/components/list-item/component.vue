<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        <p>{{ pharmacy.name }}</p>
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
      <div v-if="pharmacy.metroName" :class="b('metro')">
        <span
          :style="{ 'background-color': `#${pharmacy.metroColor}` }"
          :class="b('metro-point')"
        />
        <p :class="b('metro-name')">{{ pharmacy.metroName }}</p>
      </div>
    </div>
    <div v-if="!isDefaultTheme" :class="b('button-section')">
      <UiIcon
        :name="IconName.MAP_LINK"
        width="24"
        height="24"
        :class="b('map-icon')"
        @click="$emit('showOnMap', pharmacy)"
      />
    </div>
    <p :class="b('schedule')">{{ pharmacy.workTime }}</p>
    <div v-if="!isDefaultTheme" :class="b('button-section')">
      <FormButton
        :class="
          b('button', {
            favorite: isFavorite,
          })
        "
        @click="toggleFavoritePharmacy"
      >
        <UiIcon
          v-if="isFavorite"
          :name="IconName.HEART"
          width="20"
          height="20"
          :class="b('icon')"
        />
        {{ isFavorite ? $t('common.cancel') : $t('ui.select.select') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { PharmacyInfoItem, PharmacyStorehouse } from '@/entities/product/model';
import { FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const props = defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
});
defineEmits({
  showOnMap(item: PharmacyInfoItem) {
    return item;
  },
});

const favoriteStore = useFavoriteStore();
const isFavorite = computed(
  () =>
    String(props.pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id),
);

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy({
    ...props.pharmacy,
    storeId: props.pharmacy.id,
  });
};

const { b } = useStyle('product-list-item');
</script>

<style scoped lang="scss">
$block: product-list-item;

.#{$block} {
  &__metro {
    display: flex;
    align-items: center;

    &-point {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-right: 5px;
    }

    &-name {
      @include fontCapture;
    }
  }
}

.#{$block}--theme--gz {
  display: grid;
  padding: 22px 20px;
  grid-template-columns: 1fr 80px 1fr 160px;
  align-items: center;
  gap: 20px;
  border-top: 1px solid color(grey-silver);
  border-bottom: 1px solid color(grey-silver);

  @include small-desktop {
    grid-template-columns: minmax(267px, 1fr) 80px 1fr 160px;
  }
  .#{$block} {
    &__address-title {
      display: flex;
      align-items: center;
      gap: 4px;

      p {
        color: color(mine-shaft);
        @include fontBoldRegular;
      }
    }

    &__address-city {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__schedule {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__button-section {
      display: flex;
      justify-content: center;
    }

    &__button {
      &--favorite {
        background-color: color(secondary);

        &:hover {
          background-color: color(secondary-hover);
        }
      }
    }

    &__icon {
      margin-right: 4px;
    }

    &__map-icon {
      color: color(primary);
      cursor: pointer;

      &:hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--366 {
  display: grid;
  padding: 16px 24px;
  gap: 12px;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  background: color(white-light);

  @include small-desktop {
    grid-template-columns: 1fr 1fr;
  }

  @include desktop {
    gap: 25px;
  }

  .#{$block} {
    &__address-title {
      display: flex;
      align-items: center;
      gap: 4px;

      p {
        color: color(mine-shaft);
        @include fontBoldRegular;
      }
    }

    &__address-city {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__schedule {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }
  }
}
</style>
