<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('header-block')">
        <h1 :class="b('title')">
          {{
            metroPrefix
              ? $t('pharmacy.pharmacies')
              : $t('pharmacy.pharmaciesIn')
          }}
          <span v-if="metroPrefix">{{ title }}</span>
          <span
            v-else
            :class="b('region-modal-trigger-text')"
            @click="isRegionModalOpened = true"
          >
            {{ title }}
          </span>
        </h1>

        <div :class="b('links-block')">
          <NuxtLink
            v-for="(nav, index) in links"
            :key="index"
            :class="b('link')"
            :to="nav.link"
            :active-class="b('current-link')"
          >
            {{ nav.name }}
          </NuxtLink>
        </div>
      </div>

      <slot />
    </div>

    <SelectRegionModal
      v-if="isRegionModalOpened"
      v-model:show="isRegionModalOpened"
    />
  </UiContainer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue/dist/vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useStyle } from '@/shared/lib/style';
import { ILocalStore } from '@/entities/stores/model';

const props = defineProps({
  aroundClock: {
    type: Boolean,
    default: false,
  },
  takeToday: {
    type: Boolean,
    default: false,
  },
  isHiddenTitle: {
    type: Boolean,
    default: false,
  },
  withMetro: {
    type: Boolean,
    default: false,
  },
  pharmacies: {
    type: Array as PropType<Array<ILocalStore>>,
    default: () => [],
  },
});

const route = useRoute();

const SelectRegionModal = defineAsyncComponent(
  () => import('@/features/city/select-region-modal/component.vue'),
);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const isRegionModalOpened = ref(false);
const cityStore = useCityStore();

const aptekiMapTitle = computed(() => {
  return cityStore.activeCityOrRegionDecName;
});

const metroPrefix = computed(() => {
  return route.params?.metro;
});

const getMetro = computed(() => {
  if (props.pharmacies[0] && props.pharmacies[0].metros) {
    return props.pharmacies[0].metros.find(
      (elem) => elem.prefix === route.params?.metro,
    );
  }

  return {} as ILocalStore;
});

const title = computed(() => {
  if (!metroPrefix.value) {
    return cityStore.activeCityOrRegionDecName;
  }

  return `${t('pharmacy.aroundMetro')} ${getMetro.value?.name}`;
});

const { t } = useI18n();
const getBreadcrumbsMetro = computed(() => {
  return [
    { name: cityStore.mainPageName, link: routerPath.index() },
    {
      name: `${t('pharmacy.pharmaciesIn')} ${aptekiMapTitle.value}`,
      link: routerPath.aptekiMap(),
    },
    {
      name: `${t('pharmacy.pharmaciesIn')} ${t('pharmacy.byMetro')} ${aptekiMapTitle.value}`,
      link: routerPath.aptekiMetro(),
    },
    {
      name: `${t('pharmacy.pharmacyNearMetro')} ${getMetro.value?.name}`,
      link: routerPath.aptekiMetroMap(metroPrefix.value),
    },
  ];
});

const getMainBreadcrumbs = computed(() => {
  return [
    { name: cityStore.mainPageName, link: routerPath.index() },
    {
      name: `${t('pharmacy.pharmaciesIn')} ${aptekiMapTitle.value}`,
      link: routerPath.aptekiMap(),
    },
  ];
});
const breadcrumbs = computed(() => {
  return metroPrefix.value
    ? getBreadcrumbsMetro.value
    : getMainBreadcrumbs.value;
});

const links = computed(() => {
  const links = [
    {
      name: t('pharmacy.byMap'),
      link: routerPath.aptekiMap(),
    },
    {
      name: t('pharmacy.byList'),
      link: routerPath.aptekiList(),
    },
  ];

  if (props.withMetro) {
    links.unshift({
      name: isDefaultTheme
        ? t('pharmacy.byMetro')
        : t('pharmacy.byStationMetro'),
      link: routerPath.aptekiMetro(),
    });
  }

  return links;
});

const { b } = useStyle('pharmacies-map');
</script>

<style scoped lang="scss">
$block: pharmacies-map;

.#{$block} {
  margin-bottom: 50px;

  &__header-block {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    border-bottom: 1px solid color(grey-concrete);
    margin-bottom: 20px;

    @include tablet {
      justify-content: space-between;
    }
  }

  &__title {
    @include fontMed34;
    padding: 8px 0;

    @include tablet {
      justify-content: space-between;
      padding: 20px 0;
    }
  }

  &__region-modal-trigger-text {
    @include fontMed34;
    color: color(primary);
    border-bottom: 1px dashed color(primary);

    @include hover {
      color: color(secondary);
      border-color: color(secondary);
    }
  }

  &__links-block {
    display: flex;
    gap: 10px;
    padding: 20px;
    align-items: center;
  }

  &__link {
    @include fontMedRegular;
    text-decoration: none;
    color: color(mine-shaft);

    @include hover {
      color: color(secondary);
    }
  }

  &__current-link {
    @include fontMedRegular;
    color: color(primary);
  }
}
</style>
