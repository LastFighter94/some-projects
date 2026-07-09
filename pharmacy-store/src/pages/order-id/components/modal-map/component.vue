<template>
  <div :class="b(true)">
    <ModalDialog
      :show="show"
      :is-fullscreen="{ mobile: true }"
      :offset="ModalDialogOffset.medium"
      max-width="980px"
      @update:show="emitUpdateShow"
    >
      <template #content>
        <h1 :class="b('title')">{{ getPharmacyName }}</h1>

        <FeatureMap
          ref="featureMap"
          :pharmacies="pharmacies as FeatureMapPharmacy[]"
          :selected-pharmacy="pharmacies[0] as FeatureMapPharmacy"
          map-height="500px"
          :is-control-panel-visible="false"
        />
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ComponentExposed } from 'vue-component-type-helpers';
import { useStyle } from '@/shared/lib/style';
import { FeatureMap } from '@/features/map';
import { ModalDialog, ModalDialogOffset } from '@/shared/ui/modal/dialog';
import { FeatureMapPharmacy } from '@/features/map/model';

defineProps({
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
  pharmacies: {
    type: Array as PropType<Array<FeatureMapPharmacy>>,
    default: () => [],
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const getPharmacyName = isDefaultTheme ? 'Аптека 36,6' : 'Аптека ГОРЗДРАВ';

const featureMap = ref<ComponentExposed<typeof FeatureMap> | null>(null);

function emitUpdateShow(value: boolean) {
  emit('update:show', value);
}

const emit = defineEmits(['update:show']);
const { b } = useStyle('order-modal-map');
</script>

<style scoped lang="scss">
$block: order-modal-map;

.#{$block} {
  &__title {
    margin: 30px 0 20px 0;
  }
}
</style>
