<template>
  <div :class="b()">
    <div :class="b('name', { all: true })">
      <SvgIcon :name="'arrowRight'" :class="b('icon')" />
      <NuxtLink :to="catalogRoute" :class="b('link', { all: true })">
        Все разделы
      </NuxtLink>
    </div>
    <div
      v-for="(category, index) in categories"
      :key="index"
      :class="b('name', { active: currentUrl === category.url })"
    >
      <NuxtLink :to="categoryRoutes[index]" :class="b('link')">
        {{ category.name }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';
import { SvgIcon } from '~/shared/ui/svg';
import type { CategoryDto } from '~/entities/catalog/model';
import { useStyle } from '~/shared/lib/style.ts';
import { routerName } from '~/router';

const { b } = useStyle('category-menu');

const route = useRoute();

const props = defineProps<{ categories: CategoryDto[] }>();

const currentUrl = computed(() => route.params.id);
const categoryRoutes = computed(() =>
  props.categories.map(
    (c) =>
      ({
        name: routerName.CATALOG_BY_CATEGORY,
        params: { id: c.url },
      }) satisfies RouteLocationRaw,
  ),
);
const catalogRoute = { name: routerName.CATALOG } satisfies RouteLocationRaw;
</script>

<style scoped lang="scss">
$block: 'category-menu';

.#{$block} {
  &__name {
    letter-spacing: 0.16px;
    border-radius: 12px;
    @include font(bodyMed);

    @include hover {
      background-color: color(soft-violet);
      color: color(amethyst-purple);
    }
  }

  &__name--all {
    display: flex;
    color: color(amethyst-purple);
    padding: 4px 0;
    align-items: center;
    gap: 4px;
    margin: 4px 0;
  }

  &__name--active {
    color: color(amethyst-purple);
  }

  &__icon {
    transform: rotate(-180deg);
  }

  &__link {
    display: block;
    padding: 5px 16px;
    color: inherit;
    text-decoration: none;
    font: inherit;
  }

  &__link--all {
    padding: 0;
  }

  &__link:visited,
  &__link:hover,
  &__link:active {
    color: inherit;
    text-decoration: none;
  }
}
</style>
