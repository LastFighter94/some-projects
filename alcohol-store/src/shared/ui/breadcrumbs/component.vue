<template>
  <div v-if="route.name !== routerName.INDEX" :class="b()">
    <div :class="b('content')">
      <template
        v-for="(item, index) in breadCrumbsStore.breadCrumbsArr"
        :key="item.name"
      >
        <NuxtLink :to="item.link" :class="b('link')">
          {{
            routerRusNameByRouterName?.[item.name as routerName] ?? item.name
          }}
        </NuxtLink>
        <div
          v-if="index < breadCrumbsStore.breadCrumbsArr.length - 1"
          :class="b('icon')"
        >
          /
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
// import { type Breadcrumb } from './model.ts';
import { useStyle } from '~/shared/lib/style';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';
import { routerName, routerRusNameByRouterName } from '~/router';

const { b } = useStyle('ui-breadcrumbs');

const route = useRoute();

const breadCrumbsStore = useBreadCrumbsStore();

// const list: Breadcrumb[] = [
//   { name: 'Главная', link: '/' },
//   { name: 'Каталог', link: '/' },
// ];
</script>

<style scoped lang="scss">
$block: 'ui-breadcrumbs';

.#{$block} {
  @include tablet {
    padding: 0;
  }

  &__content {
    display: flex;
    align-items: center;
    flex-flow: row nowrap;
    overflow-x: auto;
    padding-bottom: 10px;
    gap: 4px;
    margin-top: 16px;
  }

  &__link {
    color: color(text-sc-two);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    text-decoration: none;
    white-space: nowrap;

    @include hover {
      color: color(text-pr);
    }

    &:last-of-type {
      color: color(dark-violet);
      cursor: pointer;
    }
  }

  &__text {
    white-space: nowrap;
  }

  &__icon {
    color: color(text-sc-two);
  }
}
</style>
