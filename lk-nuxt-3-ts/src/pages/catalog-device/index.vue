<template>
  <div :class="b()">
    <PageHeaderSection
      :name="gadget?.name ?? 'Девайс'"
      :description="headerDeviceDescription"
      :class="b('only-desktop')"
    />

    <template v-if="gadget">
      <!-- // todo - можно в один компонент объединить теоретически, либо обертку - хотя пока проще так -->
      <CatalogDeviceTabletMobile
        v-model:deal-type="dealType"
        v-model:current-price="currentPrice"
        :gadget="gadget"
        @create-new-subscription="createNewSubscription"
      />

      <CatalogDeviceDesktopOverDesktop
        v-model:deal-type="dealType"
        v-model:current-price="currentPrice"
        :gadget="gadget"
        @create-new-subscription="createNewSubscription"
      />
    </template>
  </div>
</template>

<script setup lang="ts" async>
import { useRoute } from 'nuxt/app';
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { normalizeRouteParam } from '~/shared/lib/router.ts';
import { CatalogDeviceTabletMobile } from '~/pages/catalog-device/components/tablet-mobile';
import { CatalogDeviceDesktopOverDesktop } from '~/pages/catalog-device/components/desktop-over-desktop';
import type { Price } from '~/entities/dictionary/model';
import { routerName } from '~/router/model.ts';
import { useGadgetByDeviceParamName } from '~/shared/composition/useGadgetByDeviceParamName.ts';
import { useDeviceHeaderDescription } from '~/shared/composition/useDeviceHeaderDescription.ts';
import type { StateNewSubscription } from '~/entities/stores/globStore/store-model.ts';
import { killTagsInStr } from '~/shared/lib/glob-functions.ts';
import { rL } from '~/shared/locale/ru.ts';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';

const { b } = useStyle('catalog-device-page-block');

const globalStore = useGlobalStore();
const route = useRoute();
const router = useRouter();

const extrasStore = useExtrasStore();

const deviceParam = computed(() => {
  return normalizeRouteParam(route.params.device);
});

const dealType = ref<'rent' | 'buy'>('rent');
const currentPrice = ref<number>(0);

const { gadget } = useGadgetByDeviceParamName(deviceParam, globalStore);

const { headerDeviceDescription } = useDeviceHeaderDescription(
  gadget.value?.description ?? '',
  rL.fallback.deviceDescription,
  killTagsInStr,
);

watch(
  () => gadget.value,
  (val) => {
    if (val?.prices?.length) {
      currentPrice.value = val.prices[0].price;
    }
  },
  { immediate: true },
);

const currentPriceInfo = computed<Price | null>(() => {
  const gadgetValue = gadget.value;
  const priceValue = currentPrice.value; // <- явно развернули .value

  if (!gadgetValue || !priceValue) return null;

  return gadgetValue.prices.find((p) => p.price === priceValue) ?? null;
});

watch(
  () => dealType.value,
  (val) => {
    extrasStore.setIsRent(val !== 'buy');

    if (currentPriceInfo.value?.requiredPeriod === 1) {
      extrasStore.setDownPayment(currentPriceInfo.value?.downPayment ?? 0);
    }
  },
  { immediate: true },
);

const createNewSubscription = async () => {
  const priceInfo = currentPriceInfo.value;
  const device = gadget.value;
  if (!priceInfo || !device) return;

  // FIX OF PREVIOUS VERSION то что в примечаниях - избыточно - в прошлом ЛК не было refactor этой часть
  const data: StateNewSubscription = {
    device: device.id,
    month: priceInfo.month,
    // insurance: false,
    // delivery: false,
    office: globalStore.getCatalog?.org?.pickup_offices[0]?.id ?? 0,
    // extras: [],
    period: priceInfo.period,
    priceID: priceInfo.id,
    requiredPeriod: priceInfo.requiredPeriod,
    monthTarif: priceInfo.monthTarif,
    // description: priceInfo.description,
    insurancePrice: priceInfo.insurancePrice > 0 ? priceInfo.insurancePrice : 0,
  };

  globalStore.setNewSubscription(data);

  // переход по route дальше

  await router.push({
    name: routerName.CATALOG_EXTRAS,
    params: {
      device: deviceParam.value,
    },
  });
};
</script>

<style scoped lang="scss">
$block: 'catalog-device-page-block';

.#{$block} {
  &__only-desktop {
    display: none;

    @include desktop {
      display: flex;
    }
  }
}
</style>
