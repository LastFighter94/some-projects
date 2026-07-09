<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { CatalogFilterItemType } from '@/features/catalog/filter-item/model';

defineProps({
  items: {
    type: Array as PropType<CatalogFilterItemType[]>,
    default: () => [],
  },
});
defineEmits({
  selectFilter(item: CatalogFilterItemType) {
    return item && 'id' in item;
  },
});
const { b } = useStyle('filter-menu-mobile-price');
</script>

<template>
  <div :class="b()">
    <div
      v-for="(item, key) in items"
      :key="key"
      :class="b('content-element')"
      @click.prevent="$emit('selectFilter', item)"
    >
      <FormCheckbox
        v-model:value="item.checked"
        :disabled="item.disabled"
        :label="item.name"
      />
      <p v-if="item.count" :class="b('content-element-count')">{{ item.count }}</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.filter-menu-mobile-price {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  &__content-element {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__content-element-count {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    color: color(grey-nobel);
  }
}
</style>
