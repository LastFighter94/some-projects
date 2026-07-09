<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('name')">{{ pharmacy.name }}</div>

    <div :class="b('address')">
      {{ pharmacy.address }}
    </div>

    <template v-if="pharmacy.metros?.length && isGzTheme">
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

    <p :class="b('schedule')">
      <span v-if="isGzTheme" :class="b('schedule-dot')">
        <i :class="b('schedule-point')" />
      </span>
      {{ pharmacy.workTime }}
    </p>

    <p
      v-if="String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id)"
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
            String(pharmacy.id) === String(favoriteStore?.favoritePharmacy?.id),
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
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ILocalStore } from '@/entities/stores/model';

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

const toggleFavoritePharmacy = () => {
  favoriteStore.toggleFavoritePharmacy(props.pharmacy);
};

const { b } = useStyle('favorite-pharmacy-card-item');
defineEmits(['showOnMap']);
</script>

<style scoped lang="scss">
$block: favorite-pharmacy-card-item;

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px 20px;
  background: color(white-light);
  border-width: 1px 0 1px 0;
  border-color: color(grey-whisper);
  border-style: solid;
  gap: 8px;

  &__name {
    @include fontBoldRegular;
    color: color(primary-004-b-80);
    text-decoration: underline;
  }

  &__address {
    @include fontCapture;
  }

  &__metro,
  &__schedule {
    @include fontCapture;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__metro-dot,
  &__schedule-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  &__schedule-dot {
    display: flex;
    justify-content: center;
    align-items: center;
    background: color(green-txt);
  }

  &__schedule-point {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: color(white-light);
  }

  &__favorite-text {
    @include fontRegular;
    display: flex;
    gap: 4px;
    color: color(green-txt);
  }

  &__button {
    &.button-grey {
      border-color: color(grey-dark-silver) !important;
      color: color(grey-dim) !important;
    }
  }
}
</style>
