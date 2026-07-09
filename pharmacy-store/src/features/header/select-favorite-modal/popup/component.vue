<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <UiIcon
      :name="IconName.CLOSE"
      width="12"
      height="12"
      :class="b('close')"
      @click="$emit('closePopup')"
    />

    <h2 :class="b('title')">{{ pharmacy.name }}</h2>

    <div :class="b('address')">
      {{ pharmacy.address }}
    </div>

    <template v-if="pharmacy.metros?.length && isGzTheme">
      <div
        v-for="metro in pharmacy.metros"
        :key="metro.name"
        :class="b('city')"
      >
        <span
          :class="b('city-dot')"
          :style="`background-color: #${metro.color}`"
        />
        <p :class="b('city-name')">{{ metro.name }}</p>
      </div>
    </template>

    <div v-if="isGzTheme" :class="b('schedule')">
      {{ pharmacy.workTime }}
    </div>

    <div v-if="isDefaultTheme" :class="b('phone')">
      {{ pharmacy.phone }}
    </div>

    <div :class="b('button-container')">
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
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { ILocalStore } from '@/entities/stores/model';

defineEmits(['closePopup']);

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const favoriteStore = useFavoriteStore();

const props = defineProps({
  pharmacy: {
    type: Object as PropType<ILocalStore>,
    default: () => {},
  },
});

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy(props.pharmacy);
};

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
  padding: 10px 15px;
  width: 250px;
  display: flex;
  flex-direction: column;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);

  &__city {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 4px;
  }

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

  &__title {
    color: color(mine-shaft);
  }

  &__address {
    @include fontCapture;
    display: flex;
    align-items: center;
    gap: 2px;
    line-height: 1.2;
  }

  &__button-container {
    display: flex;
    flex-direction: column;
    justify-items: center;
  }

  &__favorite-text {
    @include fontRegular;
    display: flex;
    gap: 4px;
    color: color(green-txt);
  }

  &__button {
    width: 100%;
    margin-top: 8px;

    &.button-grey {
      border-color: color(grey-dark-silver);
      color: color(grey-dim);
    }
  }
}

.#{$block}--theme--gz {
  padding: 14px;

  .#{$block} {
    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 100%;
    }

    &__city-name {
      @include fontCapture;
    }

    &__schedule {
      @include fontCapture;
      display: flex;
      align-items: center;
      gap: 2px;
      margin-bottom: 8px;
    }

    &__title {
      @include fontBoldRegular;
      margin-bottom: 4px;
    }

    &__address {
      margin-bottom: 4px;
    }
  }
}

.#{$block}--theme--366 {
  padding: 20px;
  width: 280px;

  .#{$block} {
    &__title {
      @include fontCapture;
    }

    &__phone {
      @include fontCapture;
      color: color(grey-nobel);
    }
  }
}
</style>
