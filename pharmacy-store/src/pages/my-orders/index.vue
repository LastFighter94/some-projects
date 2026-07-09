<template>
  <UserLayout
    :page-title="$t('menu.myOrders')"
    :center-block-max-width="isDefaultTheme ? 'none' : '765px'"
    :is-bordered-gz="false"
  >
    <template #default>
      <div ref="refListItems" :class="b(true)">
        <h1 :class="b('title')">
          {{ $t('menu.myOrders') }}
          <UiIcon
            v-if="isGzTheme"
            :name="IconName.BASKET_ORDER"
            width="20"
            height="24"
          />
        </h1>

        <div :class="b('container')">
          <div :class="b('orders-top')">
            <div :class="b('orders-type-select')">
              <span :class="b('label')">{{ $t('myOrders.orderStatus') }}</span>
              <FormSelect
                v-model:value="chosenOrderStatus"
                :class="b('status-select')"
                :options="orderTypesOptions"
                :size="
                  isDefaultTheme ? FormSelectSize.medium : FormSelectSize.small
                "
                :view="FormSelectView.primary"
                :dropdown-width="isDefaultTheme ? 130 : 170"
                @update:value="onOrdersStatusChange"
              />
            </div>

            <div :class="b('qr-code-container')">
              <div :class="b('qr-code')">
                <UiIcon
                  :name="
                    isDefaultTheme ? IconName.QR_APP_366 : IconName.QR_APP_GZ
                  "
                  type="solid"
                  width="80"
                  height="80"
                  is-filled
                />
              </div>
              {{ $t('myOrders.installApp') }}
            </div>
          </div>

          <ul v-if="ordersList.length" :class="b('orders-list')">
            <li
              v-for="order in displayedItems"
              :key="order.number"
              :class="b('order')"
            >
              <div v-if="isGzTheme" :class="b('order-info')">
                <span :class="b('date')">{{
                  order.createdAt ? formatDate(order.createdAt) : ''
                }}</span>
                <NuxtLink
                  v-if="order.id"
                  :to="routerPath.orderId(String(order.id))"
                  :class="b('title-link')"
                >
                  {{ $t('myOrders.order') }} №{{ order.number }}
                </NuxtLink>
                <span :class="b('sum')">{{ order.sum }} руб</span>
              </div>

              <div v-if="isDefaultTheme">
                <NuxtLink
                  v-if="order.id"
                  :to="routerPath.orderId(String(order.id))"
                  :class="b('title-link')"
                >
                  {{ $t('myOrders.order') }} №{{ order.number }},
                  {{ order.createdAt ? formatDate(order.createdAt) : '' }}
                </NuxtLink>
                <p :class="b('sum')">
                  {{ $t('myOrders.orderSum') }} {{ order.sum }} руб
                </p>
              </div>

              <div :class="b('status')">
                <div
                  v-if="order.status?.code === OrderStatusCode.CANCELED"
                  :class="b('canceled-icon')"
                >
                  <UiIcon :name="IconName.CROSS" width="16" height="16" />
                </div>
                <div
                  v-else-if="order.status?.code === OrderStatusCode.COMPLETED"
                  :class="b('completed-icon')"
                >
                  <UiIcon
                    :name="IconName.GREEN_OK_CIRCLE"
                    width="16"
                    height="16"
                    is-filled
                  />
                </div>
                <UiIcon
                  v-else
                  :name="IconName.CLOCK"
                  width="26"
                  height="26"
                  :class="b('ready-to-get-icon')"
                />
                {{
                  order.status?.code
                    ? order.status?.description || order.status?.code
                    : ''
                }}
              </div>
            </li>
          </ul>

          <p v-else :class="b('no-orders')">
            {{ $t('myOrders.haveNoOrders') }}
          </p>

          <UiPagination
            v-if="ordersList.length"
            v-model:page="activePage"
            :total-pages="totalPages"
            :class="b('pagination')"
            @update:page="onChangePage"
          />
        </div>
      </div>
    </template>
  </UserLayout>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { ref, computed } from 'vue';
import { UserLayout } from '@/features/user/layout';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import {
  FormSelect,
  FormSelectSize,
  FormSelectView,
} from '@/shared/ui/form/select';
import {
  orderTypes,
  orderTypesOptions,
  shortMonths,
} from '@/pages/my-orders/model';
import { routerPath } from '@/router';
import { orderApi } from '@/entities/orders/';
import {
  ISearchedOrder,
  OrderSortTypes,
  OrderStatusCode,
} from '@/entities/orders/model';
import { useUserStore } from '@/entities/user';
import { seoConfig } from '@/shared/config';
import { UiPagination } from '@/shared/ui/pagination';
import { arraylimitOffset } from '@/shared/lib/formatter/array-limiter';
import { scrollToElement } from '@/shared/lib/scroll-to-element';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const userStore = useUserStore();
const pageUrl = useRequestURL();

const chosenOrderStatus = ref<orderTypes>(orderTypes.all);
const ordersList = ref<ISearchedOrder[]>([]);
const activePage = ref(1);
const refListItems = ref<HTMLDivElement | null>(null);
const countPerPage = 20;
const currentSize = ref(20);
const totalPages = ref(1);

const displayedItems = computed(() => {
  return arraylimitOffset(
    ordersList.value,
    countPerPage,
    countPerPage * (activePage.value - 1),
  );
});

const onOrdersStatusChange = async () => {
  await getSearchedOrders();
};

onMounted(async () => {
  await userStore.waitInitializeUserData();
  await getSearchedOrders();
});

async function getSearchedOrders() {
  const filters = orderTypesOptions.find(
    (item) => item.value === chosenOrderStatus.value,
  )?.include;

  const data = await orderApi.getSearchedOrders({
    page: 1,
    size: currentSize.value,
    sort: OrderSortTypes.CREATED_AT,
    desc: true,
    filters: filters ? { status: filters } : null,
  });

  totalPages.value = Math.round((data?.total || 20) / 20);
  ordersList.value = data?.items?.length ? data.items : [];
}

function formatDate(incomeDate: string) {
  const date = new Date(incomeDate);

  return `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()} г.`;
}

async function onChangePage() {
  currentSize.value = activePage.value * 20;
  await getSearchedOrders();
  if (refListItems.value) {
    scrollToElement(refListItems.value, -100);
  }
}

const { b } = useStyle('my-orders');
useSeoMeta(seoConfig.myOrders(pageUrl));
</script>

<style scoped lang="scss">
$block: my-orders;

.#{$block} {
  &__pagination {
    margin-bottom: 20px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH3;
      margin-bottom: 26px;
    }

    &__container {
      display: contents;
    }

    &__orders-top {
      display: none;
      align-items: center;
      gap: 30px;
      flex-wrap: wrap;
      padding: 20px 30px;
      border-top: 1px solid color(grey-concrete);
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        display: flex;
      }
    }

    &__qr-code-container {
      @include fontCapture;
      display: flex;
      align-items: center;
      gap: 12px;
      background: color(sky-blue);
      padding: 4px 12px 4px 4px;
      border-radius: 12px;
      width: 72%;
    }

    &__qr-code {
      background: color(white-light);
      padding: 8px;
      border-radius: 12px;
    }

    &__orders-type-select {
      display: flex;
      align-items: center;
      width: 25%;
      gap: 8px;

      :deep(.form-select__active-label) {
        color: color(black-dark);
      }
    }

    &__label {
      @include fontRegular;
      line-height: 22px;
      color: color(grey-nobel);
      white-space: nowrap;
    }

    &__no-orders {
      @include fontBoldRegular;
      margin: 20px 0;
    }

    &__orders-list {
      list-style-type: none;
      padding: 0;
      margin-bottom: 50px;
    }

    &__order {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
      padding: 20px 30px;
      border-top: 1px solid color(grey-concrete);

      @include tablet {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }

      &:first-child {
        border-top: none;
      }
    }

    &__title-link {
      @include fontRegular;
      line-height: 24px;
      color: color(primary);
      text-decoration: none;

      @include hover {
        color: color(secondary);
      }
    }

    &__sum {
      @include fontCapture;
      line-height: 22px;
      color: color(grey-nobel);
    }

    &__status {
      @include fontRegular;
      line-height: 24px;
      display: flex;
      gap: 6px;
      width: 140px;
      align-items: center;
    }

    &__canceled-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: color(red-alert);
      color: color(white-light);
      margin-left: 4px;
      margin-right: 3px;
    }

    &__ready-to-get-icon {
      color: color(supernova);
    }

    &__ready-to-get-icon,
    &__canceled-icon {
      flex-shrink: 0;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontRegular;
      position: relative;
      top: 2px;
      background: color(white-light);
      padding: 10px 24px;
      color: color(lava);
      border: 1px solid color(grey-concrete);
      border-bottom: 1px solid color(white-light);
      width: fit-content;
      display: flex;
      gap: 10px;
    }

    &__container {
      border: 1px solid color(grey-concrete);
      margin-bottom: 15px;
    }

    &__orders-top {
      display: none;
      align-items: center;
      gap: 30px;
      padding: 20px 30px;
      border-top: 1px solid color(grey-concrete);
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        display: flex;
      }
    }

    &__qr-code-container {
      @include fontCapture;
      display: flex;
      align-items: center;
      gap: 12px;
      background: color(blue-gray-fon);
      padding: 4px 12px 4px 4px;
      border-radius: 12px;
      width: 72%;
    }

    &__qr-code {
      background: color(white-light);
      padding: 8px;
      border-radius: 12px;
    }

    &__label {
      @include fontBoldRegular;
      white-space: nowrap;
    }

    &__orders-type-select {
      :deep(.form-select__active-label) {
        color: color(black-dark);
      }
    }

    &__status-select {
      width: 170px;
    }

    &__orders-list {
      list-style-type: none;
      padding: 0;
    }

    &__order {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 20px 24px;
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }

    &__status {
      @include fontBoldCapture;
      line-height: 16px;
      display: flex;
      gap: 6px;
      width: 50%;
      align-items: center;

      @include desktop {
        width: 140px;
      }
    }

    &__canceled-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: color(red-alert);
      color: color(white-light);
      margin-left: 4px;
      margin-right: 3px;

      @include tablet {
        width: 20px;
        height: 20px;
      }
    }

    &__ready-to-get-icon {
      color: color(supernova);
      flex-shrink: 0;
      width: 22px !important;
      height: 22px !important;

      @include tablet {
        width: 26px !important;
        height: 26px !important;
      }
    }

    &__order-info {
      display: flex;
      flex-direction: column;
      margin-bottom: 10px;

      @include desktop {
        flex-direction: row;
        gap: 20px;
      }
    }

    &__title-link {
      @include fontBoldRegular;
      line-height: 19px;
      color: color(primary);
      text-decoration: none;

      @include hover {
        color: color(secondary);
      }
    }

    &__sum,
    &__date {
      @include fontBoldCapture;
      line-height: 19px;

      @include tablet {
        @include fontBoldRegular;
        line-height: 24px;
      }
    }
  }
}
</style>
