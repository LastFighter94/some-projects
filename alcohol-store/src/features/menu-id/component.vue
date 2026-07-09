<template>
  <div :class="b()">
    <p
      v-for="item in props.listArr"
      :key="item.id"
      :class="b('list-item', { 'is-active': activeId === item.id })"
      @click="() => scrollToSection(item.id)"
    >
      {{ item.label }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { IListItemData } from '~/features/menu-id/model.ts';

const emit = defineEmits(['scroll-to-section']);

const activeId = ref<number>(0);

const props = defineProps<{
  listArr: IListItemData[];
}>();

const scrollToSection = (id: number) => {
  emit('scroll-to-section', id);
  activeId.value = id;
};

const { b } = useStyle('list-items');
</script>

<style scoped lang="scss">
$block: 'list-items';

.#{$block} {
  &__list-item {
    position: relative;
    max-width: 440px;
    padding: 9px 0 9px 17px;
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
    border-radius: 0 8px 8px 0;

    @include hover {
      background-color: color(lite-violet-low);

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 100%;
        background-color: color(bluebell);
      }
    }

    &--is-active {
      background-color: color(light-grey);
      color: color(amethyst-purple);
      font-weight: 600;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 100%;
        background-color: color(amethyst-purple);
      }
    }
  }
}
</style>
