<template>
  <div>
    <div :class="b('add-tree-row')">
      <formLabel
        :label="$t('page.administration-shared-stores.store')"
      />

      <formButton
        :view="FormButtonViews.secondary"
        @click="isOpenModal = true"
      >
        {{ !values.length ? $t('page.administration-shared-stores.addStore') : $t('page.administration-shared-stores.changeStore') }}
      </formButton>
    </div>

    <div
      v-if="values.length"
      :class="b('selected')"
    >
      <div>{{ resultText }}</div>

      <div
        v-for="item in values"
        :key="item"
      >
        {{ item }},
      </div>
    </div>

    <addStoresModalForm
      v-if="isOpenModal"
      v-model:visible="isOpenModal"
      :values="values"
      @update:values="onUpdateValues"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, PropType, computed } from 'vue';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { useStyle } from '@/utils/style.ts';
import { addStoresModalForm } from './stores-modal';
import { AddStoresFormEvents } from './model.ts';
import { declOfNum } from '@/helpers';

const emit = defineEmits(Object.values(AddStoresFormEvents));

const props = defineProps({
  /**
   * v-model:values
   */
  values: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
});

const isOpenModal = ref(false);

const { b } = useStyle('add-products-form');

const resultText = computed(() => {
  const count = props.values.length;
  const first = declOfNum(count, ['Добавлен', 'Добавлено', 'Добавлено']);
  const last = declOfNum(count, ['склад', 'склада', 'складов']);

  return `${first} ${count} ${last}`;
});

function onUpdateValues(values: Array<string>) {
  emit(AddStoresFormEvents.updateValues, values);
}
</script>

<style scoped lang="scss">
.add-products-form {
  display: block;

  &__add-tree-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    grid-column-gap: 16px;
  }

  &__selected {
    margin-top: 8px;
  }
}
</style>
