<template>
  <div :class="b()">
    <NuxtLink
      v-for="(item, index) in props.items.slice(0, 4)"
      :key="index"
      :to="{ name: 'category', params: { id: item.href.toString() } }"
      :class="b('item')"
      :style="{
        backgroundImage: `url(${item.backgroundImage})`,
        backgroundPosition: 'right 15% bottom -15%',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'auto 70%',
      }"
    >
      {{ item.name }}
    </NuxtLink>

    <NuxtLink
      v-for="(item, index) in props.items.slice(4, 8)"
      :key="index + 4"
      :to="{ name: 'category', params: { id: item.href.toString() } }"
      :class="[b('item'), b('link')]"
      :style="{
        backgroundImage: `url(${item.backgroundImage})`,
        backgroundPosition: 'right 15% bottom -15%',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'auto 70%',
      }"
    >
      {{ item.name }}
    </NuxtLink>

    <NuxtLink :to="{ name: routerName.CATALOG }" :class="b('link')">
      Все категории &nbsp; <SvgIcon :name="'arrowRight'"
    /></NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { type RouteLocationRaw } from 'vue-router';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { routerName } from '~/router';

interface CatalogItem {
  name: string;
  href: RouteLocationRaw;
  backgroundImage: string;
}

interface Props {
  items: CatalogItem[];
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
});

const { b } = useStyle('main-catalog-grid');
</script>

<style scoped lang="scss">
$block: 'main-catalog-grid';

/* Блок main-catalog-grid */
.#{$block} {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: auto;
  max-width: 100%;
  overflow: auto;
  font-family: Manrope, serif;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */

  ::-webkit-scrollbar {
    display: none; /* Chrome, Safari */
  }

  @include tablet {
    grid-template-columns: repeat(20, 1fr);
    grid-auto-rows: minmax(120px, auto);
  }

  > a {
    border-radius: 16px;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */
    padding: 20px;
    color: color('dark-violet');
    text-decoration: none;
    display: flex;
    user-select: none;
    width: 142px;
    height: 84px;
    box-sizing: border-box;

    @include tablet {
      min-height: 120px;
      width: 100%;
      font-size: 20px;
    }
  }

  > a:hover {
    background-color: color('ice-moon');
  }

  > a:nth-child(1) {
    grid-column: 1;
    grid-row: 1;
  }
  > a:nth-child(2) {
    grid-column: 2;
    grid-row: 1;
  }
  > a:nth-child(3) {
    grid-column: 3;
    grid-row: 1;
  }
  > a:nth-child(4) {
    grid-column: 4;
    grid-row: 1;
  }

  /* Второй ряд — элементы 5-8 */
  > a:nth-child(n + 5) {
    grid-row: 2;
  }

  > a:nth-child(5) {
    grid-column: 1;
  }
  > a:nth-child(6) {
    grid-column: 2;
  }
  > a:nth-child(7) {
    grid-column: 3;
  }
  > a:nth-child(8) {
    grid-column: 4;
  }

  /* Последний блок растягивается на 2 ряда */
  > a:nth-child(9) {
    grid-column: 5;
    grid-row: 1 / span 2;
    background-color: color('ghost-lavender');
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100%;
    color: color('amethyst-purple');
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    padding: 4px;

    //@include small-tablet {
    //  font-size: 16px;
    //}

    @include small-desktop {
      font-size: 18px;
    }

    @include desktop {
      font-size: 20px;
    }

    @include hover {
      background-color: color('ice-moon');
    }
  }

  @include tablet {
    > a:nth-child(1),
    > a:nth-child(2),
    > a:nth-child(3),
    > a:nth-child(4) {
      grid-column: span 5;
      grid-row: 1;
    }

    > a:nth-child(n + 5) {
      grid-row: 2;
      grid-column: span 4;
    }
  }

  &__item {
    border-radius: 16px;
    box-sizing: border-box;
    display: flex;
    height: auto;
    min-height: 84px;
    padding: 12px 35% 12px 12px;
    text-decoration: none;
    background-color: color('glow-violet');
  }

  &__link {
    text-decoration: none;
  }
}
</style>
