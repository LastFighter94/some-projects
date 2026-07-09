<template>
  <div :class="b()" class="scrollbar scrollbar--scroll">
    <div :class="b('wrapper')">
      <div
        v-for="data in catalogDesktopData"
        :key="data.name"
        :class="b('item', { active: activeData === data.name })"
        @mouseenter="onMouseEnter(data)"
      >
        <img v-if="data.image" :src="data.image" alt="" />
        <div v-else :class="b('no-img-div')" />
        <p :class="b('name')">{{ data.name }}</p>
        <component
          :is="SvgIcons.arrowRight"
          v-if="data.categories.length"
          :class="b('icon')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model';
import {
  catalogDesktopData,
  type CatalogMenuItem,
} from '~/features/header/catalog-desktop';

const emits = defineEmits(['onMouseEnter']);

const activeData = ref<string>('');

function onMouseEnter(data: CatalogMenuItem) {
  emits('onMouseEnter', data);
  activeData.value = data.name;
}

const { b } = useStyle('header-catalog-navbar');
</script>

<style scoped lang="scss">
$block: 'header-catalog-navbar';

.#{$block} {
  max-width: 325px;
  //width: 100%;
  height: 100%;
  background-color: color(white);
  border-bottom-left-radius: 20px;

  &__wrapper {
    padding: 20px 9px 20px 40px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      top: 20px;
      bottom: 20px;
      right: 0;
      width: 1px;
      background-color: color('grey-line');
    }
  }

  &__item {
    padding: 4px 6px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: 16px;

    @include hover {
      background-color: color(lite-violet-low);

      .#{$block} {
        &__name {
          color: color(amethyst-purple);
        }

        &__icon {
          color: color(amethyst-purple);
        }
      }
    }

    &--active {
      background-color: color(lite-violet-low);

      .#{$block} {
        &__name {
          color: color(amethyst-purple);
        }

        &__icon {
          color: color(amethyst-purple);
        }
      }
    }
  }

  &__name {
    flex: 1;
    line-height: 140%;
    font-weight: 600;
    color: color('dark-grey');
  }

  &__no-img-div {
    width: 40px;
    height: 40px;
    background-color: color('low-grey');
    border-radius: 5px;
  }
}
</style>
