<template>
  <div :class="b()" v-bind="attrs">
    <component
      :is="iconComponent"
      v-if="Object.keys(iconComponent).length"
      :class="b('svg')"
      :name="`svg-icon-${name}`"
      :width="width"
      :height="height"
      :filled="isFilled"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, PropType, reactive } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName } from './model';

const { b } = useStyle('ui-icon');
const props = defineProps({
  name: {
    type: String as PropType<IconName>,
    required: true,
  },
  isFilled: {
    type: Boolean,
    default: false,
  },
  sizesViaCss: {
    type: Boolean,
    default: false,
  },
  width: {
    type: String,
    default: '10',
  },
  height: {
    type: String,
    default: '10',
  },
  type: {
    type: String,
    validator: (val: string) => ['solid', 'outline'].includes(val),
    default: 'outline',
  },
});

const outlineIcons = import.meta.glob('@/assets/icons/outline/*.svg');
const solidIcons = import.meta.glob('@/assets/icons/solid/*.svg');
const attrs = computed(() => {
  const attrs: { [key in string]: string } = {};

  if (!props.sizesViaCss && props.width && props.height) {
    attrs.style = `width: ${props.width}px; height: ${props.height}px`;
  }

  return attrs;
});

let iconComponent = reactive({});

if (props.name) {
  getIcon();
}

watch(
  () => props.name,
  () => {
    getIcon();
  },
);

function getIcon() {
  if (!props.name) {
    return;
  }

  const iconsPack = props.type === 'outline' ? outlineIcons : solidIcons;
  const iconsPackKeys = Object.keys(iconsPack);
  const path =
    iconsPackKeys.length && iconsPackKeys[0].includes('/src') ? '/src' : '';

  // @ts-ignore
  iconComponent = defineAsyncComponent(() =>
    iconsPack[`${path}/assets/icons/${props.type}/${props.name}.svg`](),
  );
}
</script>

<style lang="scss" scoped>
.ui-icon {
  display: flex;

  &__svg {
    display: block;
    width: 100%;
    height: 100%;
    margin: 0;
  }
}
</style>
