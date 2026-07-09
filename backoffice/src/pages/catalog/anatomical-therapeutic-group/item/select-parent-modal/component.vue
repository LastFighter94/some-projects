<template>
  <modalDialog
    max-width="640px"
    :title="$t('page.i13n-basestores.chooseParentBaseStore')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b()">
      <div :class="b('search-block')">
        <formInput
          icon="search"
          :placeholder="$t('ui.select.search')"
          v-model:value="search"
        />
      </div>

      <div :class="b('tree')">
        <uiTree
          :items="filteredItems"
          v-model:value="selectedBaseStoreId"
          :hover-effect="UtilityTreeHoverEffects.bg"
          :exclude-values="excludeId ? [excludeId] : []"
          key-field="baseStoreId"
          parent-field="parentId"
          :opened-on-initial="true"
        >
          <template #content="{ item }">
            {{ item.name }}
          </template>
        </uiTree>
      </div>
    </div>

    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="localVisible = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :disabled="!(selectedBaseStoreId)"
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="selectItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { i13nSelectParentModal } from '@/pages/i13n/basestores/edit-modal/select-parent-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { uiTree } from '@/components/ui/tree';
import type { BaseStoreDto } from '@/api/generated/locale';
import { UtilityTreeHoverEffects } from '@/components/utility/tree/model.ts';

const emit = defineEmits(Object.values(i13nSelectParentModal));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  items: {
    type: Array as PropType<Array<BaseStoreDto>>,
    default: () => [],
  },
  selectedValue: {
    type: [Number, String],
    default: '',
  },
  excludeId: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('select-parent-modal');

const localVisible = ref(props.visible);
const search = ref('');
const selectedBaseStoreId = ref(props.selectedValue);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const filteredItems = computed(() => {
  const text = String(search.value).toLowerCase();

  if (!text) {
    return props.items;
  }

  return props.items.filter((item) => {
    return item.name.toLowerCase().includes(text);
  });
});

function emitVisibleDialog(value: boolean) {
  emit(i13nSelectParentModal.updateVisible, value);
}

function selectItem() {
  if (!selectedBaseStoreId.value) {
    return;
  }

  emit(i13nSelectParentModal.select, selectedBaseStoreId.value);
  localVisible.value = false;
}
</script>

<style scoped lang="scss">
.select-parent-modal {
  display: block;
  position: relative;

  &__search-block {
    background: white;
    position: sticky;
    padding: 10px 0 0 0;
    margin-bottom: 22px;
    margin-top: -14px;
    top: -29px;
    z-index: 2;
  }

  &__tree {
    margin-top: 24px;
    padding: 12px;
    box-shadow: 0px 0px 16px 0px color('black', 0.07);
    border-radius: 8px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
    border-top: 1px solid color(secondary-gray-2);
    padding-top: 32px;
  }
}
</style>
