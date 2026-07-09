<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.i13n-regions.citiesList')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div>
      <div :class="b('prop-item')">
        <div :class="b('prop-label')">
          {{ $t('page.i13n-regions.regionCode') }}:
        </div>
        <div :class="b('prop-value')">
          {{ row.regionId }}
        </div>
      </div>

      <div :class="b('prop-item')">
        <div :class="b('prop-label')">
          {{ $t('page.i13n-regions.region') }}:
        </div>
        <div :class="b('prop-value')">
          {{ row.name }}
        </div>
      </div>

      <div :class="b('prop-item')">
        <div :class="b('prop-label')">
          {{ $t('page.i13n-regions.cities') }}:
        </div>
        <div :class="b('prop-value')">
          {{ citiesCount }}
        </div>
      </div>

      <i13nRegionCheckboxOptions
        :class="b('checkboxes')"
        v-model:value="selectedCities"
        :options="cityOptions" />
    </div>
    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="emitVisibleDialog(false)"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :gaps="FormButtonGaps.medium"
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, onMounted, PropType, ref } from 'vue';
import { cityOptions, fetchCities } from '@/pages/i13n/shared/select-options-value';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import type { RegionDto } from '@/api/generated/locale';
import { modalDialog } from '@/components/modal/dialog';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { useStyle } from '@/utils/style.ts';
import { RegionChangeCitiesModalEvents } from '@/pages/i13n/regions/count-cities-field/change-cities-modal/model.ts';
import { i13nRegionCheckboxOptions } from '../checkbox-options-form';
import api from '@/api';
import { formButton } from '@/components/form/button';

const emit = defineEmits(Object.values(RegionChangeCitiesModalEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  row: {
    type: Object as PropType<RegionDto>,
    default: () => ({}),
  },
});

const { b } = useStyle('region-change-cities-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const selectedCities = ref<Array<string>>(props.row.citiesIds || []);

onMounted(() => {
  setTimeout(() => {
    fetchCities();
  }, 500);
});

async function saveItem() {
  loaderStatus.value = BlockLoaderStatuses.loading;

  const newData = {
    ...props.row,
    citiesIds: selectedCities.value,
  };

  try {
    const { data } = await api.locale.region.updateRegion(newData.regionId, newData);

    loaderStatus.value = BlockLoaderStatuses.success;

    emit(RegionChangeCitiesModalEvents.saved, {
      ...props.row,
      ...data,
    });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

const citiesCount = computed(() => {
  return props.row.citiesIds?.length || 0;
});

function emitVisibleDialog(value: boolean) {
  emit(RegionChangeCitiesModalEvents.updateVisible, value);
}
</script>

<style scoped lang="scss">
.region-change-cities-modal {
  display: block;

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__prop-item {
    display: flex;
    flex-direction: row;
    grid-column-gap: 8px;

    & + & {
      margin-top: 8px;
    }
  }

  &__prop-label {
    @include font16;
  }

  &__prop-value {
    @include fontSemi16;
  }
}
</style>
