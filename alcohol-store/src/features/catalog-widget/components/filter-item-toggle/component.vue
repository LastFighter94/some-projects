<template>
  <div :class="b()">
    {{ name }}
    <Switch :toggle="isActiveToggle" label="" @change-toggle="onChange" />
  </div>
</template>

<script setup lang="ts">
import { Switch } from '~/shared/ui/ui-form/switch';
import { useStyle } from '~/shared/lib/style.ts';
import { type Attribute, FacetDtoTypeEnum } from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';

const { b } = useStyle('filter-item-toggle');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const props = defineProps<Attribute & { attributeIndex: number }>();
const isActiveToggle = computed<boolean>(() =>
  props.values.length ? (props.values[0].selected ?? false) : false,
);

function onChange(selected: boolean) {
  catalogWidgetStore.updateFacet(router, {
    type: FacetDtoTypeEnum.String,
    code: props.code,
    value: props.values.length ? props.values[0].name : '',
    checked: selected,
    index: {
      attribute: props.attributeIndex,
      value: 0,
    },
  });
}
</script>

<style scoped lang="scss">
$block: filter-item-toggle;

.#{$block} {
  display: flex;
  align-items: center;
  font-size: 16px;
  justify-content: space-between;
  margin-bottom: 10px;
}
</style>
