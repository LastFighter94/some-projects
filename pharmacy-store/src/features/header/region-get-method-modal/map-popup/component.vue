<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <UiIcon
      :name="IconName.CLOSE"
      width="12"
      height="12"
      :class="b('close-button')"
      @click="$emit('closePopup')"
    />

    <h2 :class="b('title')">{{ pharmacy.name }}</h2>

    <div :class="b('address')">
      {{ pharmacy.address }}
    </div>

    <template v-if="pharmacy.metros?.length">
      <div
        v-for="metro in pharmacy.metros"
        :key="metro.name"
        :class="b('metro')"
      >
        <span
          :class="b('metro-dot')"
          :style="`background-color: #${metro.color}`"
        />
        <p :class="b('metro-name')">{{ metro.name }}</p>
      </div>
    </template>

    <div :class="b('schedule', { 'before-button': withButton })">
      <UiIcon
        v-if="isGzTheme"
        width="22"
        height="22"
        :name="IconName.CLOCK"
        :class="b('schedule-icon')"
      />

      {{ getPharmacyWorkTime }}
    </div>

    <p v-if="pharmacy.phone && isGzTheme" :class="b('phone')">
      {{ pharmacy.phone }}
    </p>

    <div v-if="withButton" :class="b('button-container')">
      <FormButton
        :size="ButtonSize.MEDIUM"
        :style-type="
          favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId
            ? ButtonStyle.BORDER
            : ButtonStyle.FILLED
        "
        :class="
          b('select-button', {
            drop: favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId,
          })
        "
        @click="selectPharmacy(pharmacy)"
      >
        {{
          favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId
            ? $t('ui.select.drop')
            : $t('ui.select.select')
        }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { ILocalStore } from '@/entities/stores/model';
import { useFavoriteStore } from '@/entities/favorite/store';

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const props = defineProps({
  pharmacy: {
    type: Object as PropType<ILocalStore>,
    default: () => {},
  },
  withButton: {
    type: Boolean,
    default: false,
  },
});

const favoriteStore = useFavoriteStore();

const getPharmacyWorkTime = computed(() => {
  return props.pharmacy.schedule?.name === '24ч'
    ? 'Круглосуточно'
    : props.pharmacy.schedule?.name;
});

function selectPharmacy(pharmacy: ILocalStore) {
  if (favoriteStore.favoritePharmacy?.storeId === pharmacy.storeId) {
    favoriteStore.removeFavoritePharmacy();
  } else {
    emit('select-pharmacy', pharmacy);
  }
}

const emit = defineEmits(['select-pharmacy', 'closePopup']);

const { b } = useStyle('favorite-pharmacy-popup');
</script>

<style scoped lang="scss">
$block: favorite-pharmacy-popup;

.#{$block} {
  position: absolute;
  background: color('white-light');
  box-shadow: 0 14px 25px 0 #00000029;
  border-radius: 6px;
  padding: 28px;
  width: 308px;
  display: flex;
  flex-direction: column;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);
  color: color('mine-shaft');

  &__close-button {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 12px;
    height: 12px;
    cursor: pointer;

    @include hover {
      opacity: 0.7;
    }
  }

  &__title {
    @include fontBoldRegular;
    line-height: 24px;
    margin-bottom: 8px;
  }

  &__address,
  &__metro,
  &__schedule {
    @include fontCapture;
    line-height: 24px;
    margin-bottom: 6px;
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__metro-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  &__schedule {
    margin-bottom: 0;

    &--before-button {
      margin-bottom: 20px;
    }
  }

  &__select-button {
    width: 100%;

    &--drop {
      border-color: color('mine-shaft');
      color: color('mine-shaft');
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__schedule {
      display: flex;
      color: color('primary');
      gap: 8px;
      margin-bottom: 6px;
    }

    &__phone {
      color: color('grey-nobel');
      margin-bottom: 20px;
    }
  }
}
</style>
