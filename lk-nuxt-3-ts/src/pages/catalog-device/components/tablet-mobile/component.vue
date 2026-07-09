<template>
  <div :class="b()">
    <!-- // todo - Теги приходят или нет с сервера? вопрос на засыпку -->
    <CatalogDeviceImgSlider :gadget-images="gadget.images" />
    <!--      :tags-arr="[tagsArr[0]]"-->

    <div>
      <div v-if="tagsArr.length" :class="b('tags')">
        <!-- // todo - Теги приходят или нет с сервера? вопрос на засыпку -->
        <UiTag
          v-for="tag in tagsArr.slice(1)"
          :key="tag.text"
          :color="tag.color"
          :text="tag.text"
        />
      </div>

      <PageHeaderSection
        :name="gadget?.name ?? 'Девайс'"
        :description="headerDeviceDescription"
        :margin-bottom-mobile-size="'0'"
        :margin-bottom-desktop-size="'0'"
      />
    </div>

    <div :class="b('price-period-characteristics-info')">
      <div :class="b('period-and-type-wrapper')">
        <CatalogDevicePeriodAndType
          v-model="localDealType"
          v-model:current-price="localCurrentPrice"
          :prices-arr="gadget.prices"
        />
      </div>

      <CatalogDeviceCharacteristics :parameters="gadget.parameters" />

      <UiNote
        :text="'При предъявлении водительского удостоверения, можем выдать модель со скоростью до 45 км/ч'"
        :color="NoteColors.Success"
      />
    </div>

    <div :class="b('continue-block')">
      <UiButton
        :color="BtnColors.Primary"
        :name="
          dealType === 'rent' ? 'Продолжить с арендой' : 'Продолжить с выкупом'
        "
        @click="emit('create-new-subscription')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.js';
import { CatalogDeviceImgSlider } from '~/pages/catalog-device/components/img-slider/index.js';
import { PageHeaderSection } from '~/features/page-header-section/index.js';
// import { TagTypes } from '~/shared/ui/tag/model.js';
import type { Gadget } from '~/entities/dictionary/model/index.js';
import { UiTag } from '~/shared/ui/tag';
import { type TagData } from '~/pages/catalog-device/components/img-slider/model.ts';
import { CatalogDevicePeriodAndType } from '~/pages/catalog-device/components/period-and-type';
import { CatalogDeviceCharacteristics } from '~/pages/catalog-device/components/characteristics';
import { NoteColors } from '~/shared/ui/note/model.ts';
import { UiNote } from '~/shared/ui/note';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { killTagsInStr } from '~/shared/lib/glob-functions.ts';
import { rL } from '~/shared/locale/ru.ts';
import { useDeviceHeaderDescription } from '~/shared/composition/useDeviceHeaderDescription.ts';

const props = defineProps<{
  gadget: Gadget;
  dealType: 'rent' | 'buy';
  currentPrice: number;
}>();

const emit = defineEmits<{
  (e: 'update:dealType', value: 'rent' | 'buy'): void;
  (e: 'update:currentPrice', value: number): void;
  (e: 'create-new-subscription'): void;
}>();

const localDealType = computed({
  get: () => props.dealType,
  set: (val) => emit('update:dealType', val),
});

const localCurrentPrice = computed({
  get: () => props.currentPrice,
  set: (val) => emit('update:currentPrice', val),
});

const { headerDeviceDescription } = useDeviceHeaderDescription(
  props.gadget?.description ?? '',
  rL.fallback.deviceDescription,
  killTagsInStr,
);

const tagsArr: TagData[] = [];

// const tagsArr: TagData[] = [
//   {
//     icon: 'svgIot',
//     color: TagTypes.white,
//     text: 'IoT установлен',
//   },
//   {
//     color: TagTypes.blue,
//     text: 'Возможен выкуп',
//   },
//   {
//     color: TagTypes.grey,
//     text: '2 батареи 12 Ah',
//   },
// ];

const { b } = useStyle('catalog-device-mobile-tablet');
</script>

<style scoped lang="scss">
$block: 'catalog-device-mobile-tablet';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include desktop {
    display: none;
  }

  &__tags {
    display: flex;
    gap: 4px;
    margin-bottom: 8px;
  }

  &__price-period-characteristics-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__period-and-type-wrapper {
    gap: 16px;
    padding: 24px;
    background-color: color('white');
    border-radius: 24px;
    height: fit-content;
    box-shadow:
      0 8px 12px -2px rgba(31, 31, 31, 0.05),
      0 2px 12px -4px rgba(0, 0, 0, 0.05);
    display: flex;
    flex-direction: column;
  }

  &__continue-block {
    padding: 12px;
    background-color: color('white');
    border-radius: 20px;
  }
}
</style>
