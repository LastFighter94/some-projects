<template>
  <div :class="b()">
    <div v-if="isCatalogRoute" :class="b('breadcrumbs-block')">
      <div
        v-for="crumb in breadCrumbsByCatalogRoute"
        :key="crumb.name"
        :class="
          b('breadcrumbs-item', {
            isFirstRoute: crumb.name === routerName.CATALOG,
          })
        "
      >
        <!-- First crumb -->
        <template v-if="crumb.name === routerName.CATALOG">
          <SvgIcon
            name="svgArrowLeft"
            width="26px"
            height="26px"
            @click="router.back()"
          />

          <div :class="b('catalog-crumb')">
            <SvgIcon name="svgCatalog" width="26px" height="26px" />
            <span :class="b('desktop')">{{ crumb.label }}</span>
            <span :class="b('mobile')">{{ truncate(crumb.label) }}</span>
          </div>
        </template>

        <!-- Other crumbs -->
        <template v-else>
          <SvgIcon name="svgArrowRight" width="12px" height="12px" />
          <span :class="b('desktop')">{{ crumb.label }}</span>
          <span :class="b('mobile')">{{ truncate(crumb.label) }}</span>
        </template>
      </div>
    </div>

    <template v-else>&nbsp;</template>

    <div :class="b('notification-icon')">
      <SvgIcon
        :name="'svgUserIcon'"
        :width="'16px'"
        :height="'16px'"
        @click="() => navigateTo({ name: routerName.PROFILE })"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { routerName } from '~/router/model';
import { truncate } from '~/shared/lib/glob-functions.ts';

type Breadcrumb = {
  name: routerName;
  label?: string;
};

const { b } = useStyle('catalog-desktop-layout-header');

const route = useRoute();
const router = useRouter();

const catalogRouteNames = new Set<routerName>([
  routerName.CATALOG_DEVICE,
  routerName.CATALOG_EXTRAS,
  routerName.CATALOG_USER,
]);

const isCatalogRoute = computed(
  () =>
    typeof route.name === 'string' &&
    catalogRouteNames.has(route.name as routerName),
);

const breadCrumbsByCatalogRoute = computed<Breadcrumb[]>(() => {
  const crumbs: Breadcrumb[] = [{ name: routerName.CATALOG, label: 'Каталог' }];

  if (route.params.device) {
    crumbs.push({
      name: routerName.CATALOG_DEVICE,
      label: String(route.params.device),
    });
  }

  if (route.name === routerName.CATALOG_EXTRAS) {
    crumbs.push({
      name: routerName.CATALOG_EXTRAS,
      label: 'Услуги и получение',
    });
  }

  if (route.name === routerName.CATALOG_USER) {
    crumbs.push(
      { name: routerName.CATALOG_EXTRAS, label: 'Услуги и получение' },
      { name: routerName.CATALOG_USER, label: 'Личные данные' },
    );
  }

  return crumbs;
});
</script>

<style scoped lang="scss">
$block: 'catalog-desktop-layout-header';

.#{$block} {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 24px;
  box-shadow:
    0 8px 12px -2px rgba(31, 31, 31, 0.05),
    0 2px 12px -4px rgba(0, 0, 0, 0.05);
  background-color: color('white');
  padding: 12px 20px;
  margin: 4px;
  height: 64px;

  &__notification-icon {
    background-color: color('bg-base');
    border-radius: 50%;
    height: 44px;
    width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0; // чтобы не уменьшался при flex
    overflow: hidden; // чтобы svg не торчал
  }

  &__breadcrumbs-block {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__breadcrumbs-item {
    display: flex;
    align-items: center;
    color: color('base-secondary');
    font-size: 12px;
    gap: 2px;
    font-style: normal;
    font-weight: 500;
    letter-spacing: 0.12px;

    @include desktop {
      font-size: 14px;
      gap: 4px;
    }

    &--isFirstRoute {
      gap: 16px;

      @include desktop {
        gap: 8px;
      }
    }
  }

  &__catalog-crumb {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__desktop {
    display: none;

    @include betweenDesktopAndTablet {
      display: block;
    }
  }

  &__mobile {
    display: block;
    width: min-content;

    @include betweenDesktopAndTablet {
      display: none;
    }
  }
}
</style>
