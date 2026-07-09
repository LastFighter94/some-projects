<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        {{ pharmacy.name }}
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
      <p v-if="isGzTheme && distance" :class="b('address-distance')">
        <UiIcon
          :name="IconName.WALK"
          :is-filled="false"
          width="24"
          height="24"
        />
        {{ distance > 1000 ? `${distance / 1000} км.` : `${distance} м.` }}
      </p>
    </div>

    <div v-if="isGzTheme">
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
    </div>

    <p :class="b('schedule')">{{ pharmacy.workTime }}</p>

    <div :class="b('controller')">
      <p
        v-if="
          String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)
        "
        :class="b('favorite-text')"
      >
        <UiIcon
          :name="IconName.HEART"
          :is-filled="false"
          width="24"
          height="24"
        />

        {{ $t('ui.chip.favoritePharmacy') }}
      </p>

      <FormButton
        :size="ButtonSize.MEDIUM"
        :style-type="ButtonStyle.BORDER"
        :class="[
          b('button'),
          {
            'button-grey':
              String(pharmacy.id) ===
              String(favoriteStore?.favoritePharmacy?.id),
          },
        ]"
        @click="toggleFavoritePharmacy"
      >
        {{
          String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)
            ? $t('ui.select.drop')
            : $t('ui.select.select')
        }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { onMounted, PropType, ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ILocalStore } from '@/entities/stores/model';
import { getUserLocation, calculateDistance } from '@/utils/useGeo';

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
const distance = ref<number | null>(null);

onMounted(() => {
  setDistance();
});

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy(props.pharmacy);
};

async function setDistance() {
  const userLocation = await getUserLocation();
  if (userLocation)
    distance.value = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      props.pharmacy.latitude,
      props.pharmacy.longitude,
    );
}

const { b } = useStyle('favorite-pharmacy-list-item');
</script>

<style scoped lang="scss">
$block: favorite-pharmacy-list-item;

.#{$block} {
  padding: 16px;
  background: color(white-light);

  &__address {
    &--address-secondary {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  }

  &__address-city {
    @include fontCapture;
    color: color(mine-shaft);
  }

  &__address-distance {
    @include fontCapture;
    display: flex;
    align-items: center;
    color: color(grey-nobel);
    margin-top: 10px;
  }

  &__available-products {
    @include fontCapture();
    color: color(green-txt);
  }

  &__metro {
    @include fontBoldCapture;
    display: flex;
    align-items: flex-start;
    gap: 4px;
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

  &__schedule {
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__controller {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  &__favorite-text {
    @include fontRegular;
    display: flex;
    gap: 4px;
    color: color(green-txt);
  }

  &__button {
    &.button-grey {
      border-color: color(grey-dark-silver);
      color: color(grey-dim);
    }
  }
}

.#{$block}--theme--gz {
  display: grid;
  gap: 20px;
  align-items: flex-start;
  grid-template-columns: 1fr 1fr 1.2fr 1fr;
  border-top: 1px solid color(grey-silver);
  border-bottom: 1px solid color(grey-silver);

  &__address-title {
    @include fontBoldRegular;
    color: color(primary-004-b-80);
    text-decoration: underline;
  }
}

.#{$block}--theme--366 {
  display: grid;
  gap: 20px;
  align-items: flex-start;
  grid-template-columns: 1fr 1fr 1fr;
  margin-bottom: 12px;

  &__address-title {
    @include fontRegular;
  }
}
</style>
