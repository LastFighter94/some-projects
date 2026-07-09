<template>
  <div :class="b()">
    <div :class="b('left-side')">
      <div :class="b('slider-wrapper')">
        <!-- // todo - Теги приходят или нет с сервера? вопрос на засыпку -->

        <!--        <div :class="b('tags')">-->
        <!--          <UiTag :color="TagTypes.blue" :text="'Возможен выкуп'" />-->
        <!--          <UiTag :color="TagTypes.grey" :text="'2 батареи 12 Ah'" />-->

        <!--          <UiTag-->
        <!--            :icon="'svgIot'"-->
        <!--            :color="TagTypes.white"-->
        <!--            :text="'IoT установлен'"-->
        <!--          />-->
        <!--        </div>-->

        <CatalogDeviceImgSlider :gadget-images="gadget.images" />
      </div>

      <div :class="b('characteristics-wrapper')">
        <CatalogDeviceCharacteristics :parameters="gadget.parameters" />

        <UiNote
          :text="'При предъявлении водительского удостоверения, можем выдать модель со скоростью до 45 км/ч'"
          :color="NoteColors.Success"
        />
      </div>
    </div>

    <div :class="b('period-and-type-wrapper')">
      <CatalogDevicePeriodAndType
        v-model="localDealType"
        v-model:current-price="localCurrentPrice"
        :prices-arr="gadget.prices"
      />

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
import { CatalogDevicePeriodAndType } from '~/pages/catalog-device/components/period-and-type/index.js';
import { CatalogDeviceCharacteristics } from '~/pages/catalog-device/components/characteristics/index.js';
// import { UiTag } from '~/shared/ui/tag/index.js';
// import { TagTypes } from '~/shared/ui/tag/model.js';
import { BtnColors } from '~/shared/ui/button/model.js';
import { UiButton } from '~/shared/ui/button/index.js';
import type { Gadget } from '~/entities/dictionary/model';
import { UiNote } from '~/shared/ui/note';
import { NoteColors } from '~/shared/ui/note/model.ts';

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

const { b } = useStyle('catalog-device-desktop-over-desktop');
</script>

<style scoped lang="scss">
$block: 'catalog-device-desktop-over-desktop';

.#{$block} {
  display: none;

  @include desktop {
    display: flex;
    gap: 16px;
  }

  &__slider-wrapper {
    width: 100%;
    min-width: 696px;

    @include over-desktop {
      max-width: 554px;
    }
  }

  &__tags {
    display: flex;
    gap: 4px;
    margin-bottom: 16px;
  }

  &__left-side {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    gap: 16px;

    @include over-desktop {
      flex-direction: row;
    }
  }

  &__characteristics-wrapper {
    height: fit-content;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__period-and-type-wrapper {
    gap: 16px;
    width: 380px;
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
}
</style>
