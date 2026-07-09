<template>
  <div :class="b()">
    <div :class="b('option')">
      <FormCheckbox
        :label="name"
        :value="!!selected"
        @update:value="updateCheckbox($event, name)"
      />

      <span v-if="amount" :class="b('count')"> ({{ amount }}) </span>
    </div>

    <div v-if="selected && subValues?.length" :class="b('sub-item')">
      <div
        v-for="(subItem, subCheckboxIndex) in subValues"
        :key="subCheckboxIndex"
        :class="b('option')"
      >
        <FormCheckbox
          :label="subItem.name"
          :value="!!subItem.selected"
          @update:value="updateCheckbox($event, subItem.name, subCheckboxIndex)"
        />

        <span v-if="subItem.amount" :class="b('count')">
          ({{ subItem.amount }})
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox';
import { useStyle } from '~/shared/lib/style.ts';
import type { Value } from '~/entities/catalog/model';
import type { FilterCheckboxUpdateEventParams } from '../../model.ts';

const { b } = useStyle('checkbox');

defineProps<Value & { subValues?: Value[] }>();
const emit = defineEmits<{
  (e: 'updateCheckbox', params: FilterCheckboxUpdateEventParams): void;
}>();

function updateCheckbox(checked: boolean, name: string, subIndex?: number) {
  emit('updateCheckbox', { checked, name, subIndex });
}
</script>

<style scoped lang="scss">
$block: checkbox;

.#{$block} {
  &__option {
    display: flex;
    align-items: center;
    font-size: 16px;
    column-gap: 4px;
  }

  &__count {
    color: color(dark-grey);
  }

  &__sub-item {
    padding-left: 14px;
  }
}
</style>
