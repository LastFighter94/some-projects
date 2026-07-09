<template>
  <div>
    <div :class="b('add-tree-row')">
      <formLabel
        :label="$t('page.attribute-groups-modal.attributes')"
        tooltip-text="1"
      />

      <formButton
        :view="FormButtonViews.secondary"
        data-selenium-id="add-attributes-button"
        @click="isOpenModal = true"
      >
        {{ !selectedAttributes ? $t('page.attribute-groups-modal.addAttributes') : $t('page.attribute-groups-modal.showAttributes') }}
      </formButton>

      <div
        v-if="selectedAttributes"
        :class="b('count')"
      >
        {{ addedText }}
      </div>
    </div>

    <addAttributesModalForm
      v-if="isOpenModal"
      v-model:visible="isOpenModal"
      :values="values"
      :request-params="requestParams"
      @update:values="($event) => emit(AddAttributesFormEvents.updateValues, $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, PropType } from 'vue';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { addAttributesModalForm } from './attributes-modal';
import { AttributePageSearchRequest, BaseAttributeDto } from '@/api/generated/product';
import { AddAttributesFormEvents } from './model';
import { declOfNum } from '@/helpers';

const props = defineProps({
  /**
     * v-model:values
     */
  values: {
    type: Array as PropType<Array<BaseAttributeDto>>,
    default: () => [],
  },
  /**
   * Параметры запроса
   */
  requestParams: {
    type: Object as PropType<Partial<AttributePageSearchRequest>>,
    default: () => ({}),
  },
});

const emit = defineEmits(Object.values(AddAttributesFormEvents));

const isOpenModal = ref(false);

const { b } = useStyle('add-attributes-form');

const selectedAttributes = computed(() => {
  return props.values.length;
});

const addedText = computed(() => {
  const first = declOfNum(selectedAttributes.value, ['Добавлен', 'Добавлено', 'Добавлено']);
  const last = declOfNum(selectedAttributes.value, ['атрибут', 'атрибута', 'атрибутов']);

  return `${first} ${selectedAttributes.value} ${last}`;
});
</script>

<style scoped lang="scss">
.add-attributes-form {
  display: block;

  &__add-tree-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    grid-column-gap: 16px;
  }

  &__count {
    @include fontSemi16;
    margin-left: 24px;
  }
}
</style>
