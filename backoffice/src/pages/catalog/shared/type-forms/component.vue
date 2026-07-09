<template>
  <div :class="b()">
    <controls
      :type="type"
      :data="value"
      :dictionary-items="dictionaryItems"
      @update:data="emitUpdateData"
    />

    <template
      v-if="type === TypeFormsValues.compound"
    >
      <div
        :class="b('item', {
          mb16: true,
        })"
      >
        <div :class="b('label')">
          {{ $t('page.main-product-attributes-item.firstField') }}
        </div>
        <div :class="b('control')">
          <formSelect
            v-model:value="firstSelectValue"
            :options="compoundOptions"
          />
        </div>
      </div>

      <div :class="b('mb-16')">
        <controls
          :type="firstSelectValue"
          :data="value"
          @update:data="emitUpdateData"
        />
      </div>

      <div
        :class="b('item', {
          mb16: true,
        })"
      >
        <div :class="b('label')">
          {{ $t('page.main-product-attributes-item.secondField') }}
        </div>
        <div :class="b('control')">
          <formSelect
            v-model:value="secondSelectValue"
            :options="compoundOptions"
          />
        </div>
      </div>

      <div :class="b('mb-16')">
        <controls
          :type="secondSelectValue"
          :data="value"
          @update:data="emitUpdateData"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType, onMounted } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formSelect } from '@/components/form/select';
import { TypeFormsEvents, TypeFormsValues, typeOptions } from './model';
import { controls } from './controls';
import { GetAttributeById200Response } from '@/api/model/product.ts';
import api from '@/api';
import { DictionaryInfo } from '@/api/generated/product';

const emit = defineEmits(Object.values(TypeFormsEvents));

defineProps({
  /**
   * Тип атрибута
   */
  type: {
    // type: String as PropType<BaseAttributeDtoType | undefined>,
    type: String,
    default: undefined,
  },
  /**
   * v-model:value
   */
  value: {
    type: Object as PropType<GetAttributeById200Response>,
    required: true,
  },
});

const { b } = useStyle('type-forms');

const firstSelectValue = ref('');
const secondSelectValue = ref('');
const dictionaryItems = ref<Array<DictionaryInfo>>([]);

const compoundOptions = computed(() => {
  return typeOptions.filter((item) => item.value !== TypeFormsValues.compound);
});

onMounted(() => {
  fetchDictionaries();
});

function emitUpdateData(data: GetAttributeById200Response) {
  emit(TypeFormsEvents.updateValue, data);
}

async function fetchDictionaries() {
  try {
    const { data } = await api.product.dictionary.getAllDictionaries();
    dictionaryItems.value = data;
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}
</script>

<style scoped lang="scss">
.type-forms {
  &__item {
    padding: 12px 16px;
    background-color: rgba(238, 247, 255, 80%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-radius: 8px;

    &--mb16 {
      margin-bottom: 16px;
    }
  }

  &__label {
    color: color('primary-blue');
    display: flex;
    align-items: center;
  }

  &__mb-16 {
    margin-bottom: 16px;
  }
}
</style>
