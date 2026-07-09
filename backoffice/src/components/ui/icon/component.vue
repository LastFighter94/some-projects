<template>
  <div
    :class="b()"
    :style="`width: ${size}px;height:${size}px`"
  >
    <component
      v-if="Object.keys(iconComponent).length"
      :is="iconComponent"
      :class="b('svg')"
      :name="`svg-icon-${name}`"
      :width="size"
      :height="size"
    />
  </div>
</template>

<script lang="ts" setup>
import { watch, onBeforeMount, reactive, defineComponent } from 'vue';
import { useStyle } from '@/utils/style.ts';

const props = defineProps({
  /**
   * Наименование иконки
   */
  name: {
    type: String,
    required: true,
  },
  /**
   * Размер иконки
   */
  size: {
    type: Number,
    default: 20,
  },
  /**
   * Тип - solid, outline
   */
  type: {
    type: String,
    validator: (val: string) => ['solid', 'outline'].includes(val),
    default: 'outline',
  },
});

const { b } = useStyle('ui-icon');

// @ts-ignore
// const outlineIcons = import.meta.glob('@/assets/icons/outline/*.svg');
const outlineIcons = import.meta.glob('@/assets/icons/outline/*.svg', { eager: true });
// @ts-ignore
// const solidIcons = import.meta.glob('@/assets/icons/solid/*.svg');
const solidIcons = import.meta.glob('@/assets/icons/solid/*.svg', { eager: true });

let iconComponent = reactive({});

onBeforeMount(() => {
  if (props.name) {
    getIcon();
  }
});

watch(() => props.name, () => {
  getIcon();
});

function getIcon() {
  if (!props.name) {
    return;
  }

  const iconsPack = props.type === 'outline' ? outlineIcons : solidIcons;

  // @ts-ignore
  // iconComponent = defineAsyncComponent(() => iconsPack[`/src/assets/icons/${props.type}/${props.name}.svg`]());
  iconComponent = defineComponent(iconsPack[`/src/assets/icons/${props.type}/${props.name}.svg`].default);
}
</script>

<style lang="scss" scoped>
.ui-icon {
  display: block;

  &__svg {
    display: block;
  }
}
</style>
