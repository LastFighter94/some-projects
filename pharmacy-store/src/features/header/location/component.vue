<template>
  <div :class="b(true)" @click="emit('openRegionModal')">
    <UiIcon
      v-if="
        selectedGetMethod &&
          favoriteStore.selectedGetMethod === DeliveryTypeEnum.PICKUP
      "
      :class="b('pickup-icon')"
      width="18"
      height="18"
      :name="IconName.HOUSE"
    />
    <UiIcon
      v-else-if="
        selectedGetMethod &&
          favoriteStore.selectedGetMethod === DeliveryTypeEnum.DELIVERY
      "
      :class="b('delivery-icon')"
      width="18"
      height="18"
      :name="IconName.EMPTY_TRUCK"
    />

    <UiIcon
      v-if="!selectedGetMethod"
      :class="b('location-icon')"
      width="24"
      height="24"
      :name="IconName.LOCATION_GREY"
    />
    <p :class="b('location-name')">
      {{ cityStore.activeCityName }}
    </p>

    <template v-if="selectedGetMethod">
      <span :class="b('address-separator')">|</span>
      <span :class="b('address')">
        {{ selectedGetMethod.address }}
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FavoritePharmacy, IDeliveryPoint } from '@/entities/favorite/model';
import { useFavoriteStore } from '@/entities/favorite/store';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();
const isReadyStore = ref(false);

const selectedGetMethod = computed<FavoritePharmacy | IDeliveryPoint | null>(
  () => {
    if (!isReadyStore.value) {
      return null;
    }

    const isPickup =
      favoriteStore.selectedGetMethod === DeliveryTypeEnum.PICKUP &&
      favoriteStore.favoritePharmacy;
    const isDelivery =
      favoriteStore.selectedGetMethod === DeliveryTypeEnum.DELIVERY &&
      favoriteStore.savedAddresses.length;

    if (isPickup) {
      return favoriteStore.favoritePharmacy as FavoritePharmacy;
    }

    if (isDelivery) {
      return favoriteStore.savedAddresses.find(
        (address: IDeliveryPoint) => address.active,
      ) as IDeliveryPoint;
    }

    return null;
  },
);

onMounted(async () => {
  await favoriteStore.waitInitializeStore();

  isReadyStore.value = true;
});

const { b } = useStyle('header-location');
const emit = defineEmits(['openRegionModal']);
</script>

<style scoped lang="scss">
$block: header-location;

.#{$block} {
  @include fontBoldCapture;
  display: flex;
  align-items: center;
  gap: 4px;
  flex-basis: auto;
  white-space: nowrap;
  flex-wrap: wrap;
  color: color('primary');
  width: auto;

  @include small-desktop {
    max-width: 240px;
    flex-wrap: nowrap;
  }

  @include desktop {
    max-width: 420px;
  }

  @include over-desktop {
    max-width: 515px;
  }

  @include hover {
    color: color('secondary');
  }

  &__address-separator {
    color: color('black-dark');
  }

  &__pickup-icon,
  &__delivery-icon {
    margin-right: 3px;
  }

  &__address {
    white-space: break-spaces;

    @include tablet {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  &__delivery-icon,
  &__pickup-icon {
    min-width: 15px;
  }
}
</style>
