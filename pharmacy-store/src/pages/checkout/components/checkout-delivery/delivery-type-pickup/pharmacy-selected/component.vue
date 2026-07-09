<template>
  <div :class="b(true)">
    <div
      v-if="isPickupAnotherDay && shippingGroupCount > 1"
      :class="b('pickup-another-day-info')"
    >
      Обратите внимание! Заказ разделен на {{ shippingGroupCount }} части с
      разными датами получения.
      <span :class="b('scroll-link')" @click="scrollToProducts">
        Посмотреть
      </span>
      <br />
      Заказ в аптеке можно забрать по частям или вместе, когда будут доставлены
      все товары.
    </div>

    <div :class="b('inner-block')">
      <div :class="b('pharmacy-info')">
        <div :class="b('head')">
          <div :class="b('title')">
            <PharmacyLogo
              width="26"
              height="26"
              :logo="selectedPharmacy?.brand?.logoUrl"
            />
            <p>
              {{ selectedPharmacy.name }}
            </p>
          </div>
          <p :class="b('pharmacy-address')">
            {{ selectedPharmacy.address }}
          </p>
        </div>
        <div v-if="selectedPharmacy.storagePeriod" :class="b('save-date')">
          Срок хранения в аптеке:
          <span>{{ shelfLifeInPharmacy }}</span>
        </div>
        <div
          v-if="selectedPharmacy.subway && selectedPharmacy.subway.name"
          :class="b('metro')"
        >
          <span
            :class="b('metro-dot')"
            :style="`background-color: #${selectedPharmacy.subway.color}`"
          />
          <p>
            {{ selectedPharmacy.subway.name }}
          </p>
        </div>
        <div v-if="selectedPharmacy?.schedule" :class="b('work-time')">
          <p>
            {{ selectedPharmacy.schedule }}
          </p>
        </div>
        <div :class="b('action')">
          <FormButton
            :style-type="getButtonStyle"
            :size="ButtonSize.LARGE"
            :block="true"
            :class="b('change-pharmacy')"
            @click="changePharmacy"
          >
            Изменить аптеку
          </FormButton>
        </div>
      </div>
      <div :class="b('pharmacy-map-image')">
        <img :src="pharmacySrc" alt="" :class="b('map-location')" />
        <div :class="b('map-pin')" :style="getMarkerColor(selectedPharmacy)">
          <PharmacyLogo
            :class="b('marker')"
            :logo="selectedPharmacy?.brand?.logoUrl"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { PickupPharmacyPoint, ShippingGroupType } from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import { scrollToElement } from '@/shared/lib/scroll-to-element.ts';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { SHELF_DAYS } from '@/shared/config';
import { PharmacyInfoItemBrand } from '@/entities/product';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const emit = defineEmits(['change-pharmacy']);

const props = defineProps({
  selectedPharmacy: {
    type: Object as PropType<PickupPharmacyPoint>,
    default: () => {},
  },
});

const checkoutStore = useCheckoutStore();

const shelfLifeInPharmacyText = computed(() => {
  return declensionOfNum(props.selectedPharmacy?.storagePeriod, SHELF_DAYS);
});

const shelfLifeInPharmacy = computed(() => {
  const storagePeriod = props.selectedPharmacy?.storagePeriod;
  return isGzTheme
    ? `${storagePeriod} ${shelfLifeInPharmacyText.value} с момента поступления`
    : `${storagePeriod} ${shelfLifeInPharmacyText.value}`;
});

function getMarkerColor(selectedPharmacy: PickupPharmacyPoint) {
  const markerColorDefault = isDefaultTheme ? '#004b80' : '#00997b';
  const markerColorResult =
    (selectedPharmacy?.brand as PharmacyInfoItemBrand)?.markerColor ||
    markerColorDefault;
  return {
    border: `2px solid ${markerColorResult}`,
  };
}

const pharmacySrc = computed(
  () =>
    `https://static-maps.yandex.ru/1.x/?ll=${props.selectedPharmacy?.longitude},${props.selectedPharmacy?.latitude}&size=600,400&z=17&l=map`,
);

const blocks = computed(() => {
  return checkoutStore.state.shippingGroups;
});

const shippingGroupCount = computed(() => {
  return blocks.value.filter(
    (block) => block.groupType !== ShippingGroupType.UNALLOCATED,
  ).length;
});

const getButtonStyle = computed(() => {
  return isDefaultTheme ? ButtonStyle.BORDER : ButtonStyle.SECONDARY;
});

const isPickupAnotherDay = computed(() => {
  return blocks.value.find((block) => block.isPickupAnotherDay);
});

function changePharmacy() {
  emit('change-pharmacy');
}

function scrollToProducts() {
  const groupId = 'products-group-with-pickup-another-day';
  const el = document.getElementById(groupId);

  if (!el) {
    return;
  }

  scrollToElement(el, -40);
}

const { b } = useStyle('pharmacy-selected');
</script>

<style scoped lang="scss">
$block: 'pharmacy-selected';

.#{$block} {
  &__inner-block {
    @include tablet {
      display: flex;
      gap: 16px;
    }
  }

  &__title {
    @include fontBoldCapture;
    line-height: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    letter-spacing: 0.2px;
  }

  &__pharmacy-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-grow: 1;
    flex-basis: 0;
  }

  &__pharmacy-address {
    @include fontCapture(20px);
    margin-top: 8px;
  }

  &__save-date {
    @include fontBoldCapture;
    line-height: 20px;
    @include tablet {
      display: flex;
      flex-direction: column;
    }
  }

  &__work-time {
    @include fontCapture(20px);
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 4px;
    @include fontCapture(20px);
  }

  &__metro-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    text-align: left;
  }

  &__action {
    margin-top: 8px;
  }

  &__pharmacy-map-image {
    display: none;

    @include tablet {
      position: relative;
      display: block;
      flex-grow: 1;
      flex-basis: 0;
      border: 1px solid color(grey-whisper);
      border-radius: 4px;
      overflow: hidden;
    }
  }

  &__map-location {
    position: absolute;
    top: 50%;
    left: 50%;
    min-width: 600px;
    min-height: 400px;
    object-fit: cover;
    transform: translate(-50%, -50%);
  }

  &__pickup-another-day-info {
    @include fontCapture(20px);
    padding: 8px 12px;
    color: #212121;
    background-color: #fff2e5;
    border-radius: 4px;
    margin-bottom: 24px;
  }

  &__scroll-link {
    color: color('primary');

    @include hover {
      color: color('secondary');
    }
  }

  &__map-pin {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 32px;
    height: 32px;
    background-color: white;
    border-radius: 50% 50% 50% 0;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  &__marker {
    transform: rotate(45deg);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedCapture;
      line-height: 24px;
    }

    &__save-date {
      @include fontMedCapture;
      line-height: 20px;
    }

    &__change-pharmacy {
      @include fontRegular;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
