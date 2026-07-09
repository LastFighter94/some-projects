<template>
  <div :class="b()">
    <UiSpinLoader v-if="isLoading || !subscriptionsFetched" />

    <div v-if="hasRentItems" :class="b('rent-items--wrapper')">
      <div :class="b('rent-items--header')">
        <div>
          <span :class="b('rent-items--title')">Моя аренда</span>
          <span :class="b('rent-items--subs-count')">{{
            globalStore.getSubscriptionsCount
          }}</span>
        </div>

        <div @click="goToMyRentPage">
          <span :class="b('rent-items--all-subs-text')">Все подписки</span>
          <SvgIcon :name="'svgArrowRight'" />
        </div>
      </div>

      <!-- показывать какую-то из подписок -->
      <RentItem :subscription="subscriptions[0]" :no-dates="true" />
    </div>

    <template v-if="catalogData?.gadgets.length">
      <PageHeaderSection
        :name="'Каталог'"
        :description="'Выберите товар и продолжите оформление заказа'"
      />

      <div :class="b('catalog-items-grid')">
        <CatalogItem
          v-for="gadget in catalogData.gadgets"
          :key="gadget.id"
          :gadget="gadget"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts" async>
import { useStyle } from '~/shared/lib/style.ts';
import { type CatalogDictResponse } from '~/entities/dictionary/model';
import { dictionaryApi } from '~/entities/dictionary';
import type { ApiResponse } from '~/app/api';
import { PageHeaderSection } from '~/features/page-header-section';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { CatalogItem } from '~/pages/catalog/components/catalog-item';
import { RentItem } from '~/features/rent-item';
import { SvgIcon } from '~/shared/ui/svg';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { subscriptionApi } from '~/entities/subscription';
import {
  type Subscription,
  type SubscriptionInfoResponse,
} from '~/entities/subscription/model';
import { routerName } from '~/router/model.ts';

const { b } = useStyle('catalog-main-page-block');
const catalogData = ref<CatalogDictResponse>();

const globalStore = useGlobalStore();
const router = useRouter();

const isLoading = ref<boolean>(false);
const hasRentItems = ref<boolean>(false);
const subscriptionsFetched = ref<boolean>(false);

const subscriptions = shallowRef<Subscription[]>([]);

onMounted(async () => {
  try {
    isLoading.value = true;

    const cData: ApiResponse<CatalogDictResponse> =
      await dictionaryApi.getCatalogDict();

    if (cData.error === 'none') {
      catalogData.value = cData;

      globalStore.setCatalog(cData);
    }

    const data: ApiResponse<SubscriptionInfoResponse> =
      await subscriptionApi.getSubscriptionInfo({ type: 1, first: 1 });

    if (data.error === 'none') {
      const activeSubscriptions: Subscription[] = data.subscriptions.filter(
        ({ status }) => status !== 1,
      );
      globalStore.setSubscriptionsCount(activeSubscriptions.length);

      subscriptions.value = activeSubscriptions;

      if (subscriptions.value.length > 0) {
        hasRentItems.value = true;
      }
      subscriptionsFetched.value = true;
    }
  } catch (e) {
    console.error(e);
  } finally {
    isLoading.value = false;
  }
});

const goToMyRentPage = async () => {
  await router.push({
    name: routerName.MY_RENT,
  });
};
</script>

<style scoped lang="scss">
$block: 'catalog-main-page-block';

.#{$block} {
  display: flex;
  flex-direction: column;

  &__catalog-items-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(328px, 1fr));
    gap: 16px;
    align-items: stretch;
  }

  &__rent-items {
    &--wrapper {
      width: 100%;
      margin-bottom: 16px;

      @include tablet {
        margin-bottom: 24px;
      }

      @include desktop {
        width: 536px;
      }

      @include over-desktop {
        width: 776px;
      }
    }

    &--header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;

      > div {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }

    &--title {
      font-family: 'HeadingNow', sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 120%; /* 28.8px */
      letter-spacing: -0.2px;
      color: color('base-color');

      @include tablet {
        font-size: 20px;
      }
    }

    &--subs-count {
      background-color: color('white');
      border-radius: 50%;
      color: color('base-color');
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0; // чтобы не уменьшался при flex
      overflow: hidden; // чтобы svg не торчал
      height: 18px;
      width: 18px;
      font-size: 12px;

      @include tablet {
        height: 24px;
        width: 24px;
        font-size: 14px;
      }
    }

    &--all-subs-text {
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 16.8px */
      letter-spacing: 0.1px;
      color: color('base-color');
      margin-right: 4px;
    }
  }
}
</style>
