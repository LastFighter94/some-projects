<template>
  <div :class="b()">
    <uiIcon name="arrows-circle" :size="100" />
    <div :class="b('title')">
      Здесь пока что пусто
    </div>
    <div :class="b('desc')">
      В&nbsp;карточке товара атрибуты категории располагаются в&nbsp;две колонки.
      Выберите их&nbsp;расположение для отображения на&nbsp;странице.
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';

const { b } = useStyle('empty-list-attrs');
</script>

<style scoped lang="scss">
.empty-list-attrs {
  position: absolute;
  pointer-events: none;
  z-index: 1;
  top: 50%;
  left: 55px;
  right: 55px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;

  &__title {
    @include fontSemi16;
    margin: 16px 0;
  }

  &__desc {
    @include font16;
    text-align: center;
  }
}
</style>
