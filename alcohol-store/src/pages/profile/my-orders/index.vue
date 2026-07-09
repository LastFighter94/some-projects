<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('top-left')">
        <NuxtLink
          :to="{ name: routerName.PROFILE_MAIN_PAGE }"
          :class="b('title')"
        >
          <SvgIcon
            :class="b('arrow-icon')"
            name="arrowLeft"
            width="24"
            height="24"
          />
          Последние заказы
          <span v-if="ordersList.length" :class="b('order-count')">
            {{ ordersList.length }}
          </span>
        </NuxtLink>
      </div>
      <div :class="b('top-right')">
        <UiSelect
          :model-value="selectedType.value"
          :class="b('mobile')"
          width="148"
          :options="orderTypesOptions"
          @click="setShowModal('type', true)"
        />
        <UiSelect
          :model-value="selectedType.value"
          :class="b('desktop')"
          width="148"
          :options="orderTypesOptions"
          @update:model-value="onSelectedTypeChangeForUiSelect"
        />

        <ButtonSort
          :class="b('sort-mobile')"
          @click="setShowModal('sort', true)"
        />

        <UiSelect
          :model-value="selectedSort.value"
          width="148"
          :class="b('sort-desktop')"
          :options="sortOptions"
          @update:model-value="onSelectedSortChangeForUiSelect"
        />
      </div>
    </div>
    <div :class="b('card-wrapper')">
      <template v-if="isLoading">
        <MyOrderSkeletonCard
          v-for="item in skeletonCount"
          :key="`skeleton-${item}`"
        />
      </template>
      <template v-else>
        <template v-if="ordersList.length">
          <MyOrdersCard
            v-for="order in ordersList"
            :key="order.id"
            :order="order"
          />
        </template>
        <div v-else :class="b('empty')">Ничего не найдено</div>
      </template>

      <UiPagination
        v-model:page="pagination.currentPage"
        :total-pages="pagination.totalPages"
        @update:page="onPageChangeInClient"
      />
    </div>
  </div>

  <ModalDialogDropdown
    v-model:show="showModal.type"
    :select="selectedType"
    :options="orderTypesOptions"
    title="Статус заказа"
    @update:select="closeModalAndUpdateSelectedType"
  />

  <ModalDialogDropdown
    v-model:show="showModal.sort"
    :select="selectedSort"
    :options="sortOptions"
    title="Сортировка по дате"
    @update:select="closeModalAndUpdateSelectedSort"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { SvgIcon } from '~/shared/ui/svg';
import { MyOrdersCard } from '~/pages/profile/my-orders/card';
import { MyOrderSkeletonCard } from '~/pages/profile/my-orders/skeleton-card';
import { routerName } from '~/router/model.ts';
import { orderTypesOptions } from '~/pages/profile/my-orders/model';
import { ButtonSort } from '~/shared/ui/ui-button/button-sort';
import { useStyle } from '~/shared/lib/style';
import {
  type OrderSearchDto,
  OrderSortTypes,
} from '~/entities/orders/model/server-model';
import { orderEndpoints } from '~/entities/orders/api';
import { useSimplePagination } from '~/app/api/lib/pagination';
import { UiPagination } from '~/shared/ui/pagination';
import { ModalDialogDropdown } from '~/shared/ui/modal/dialog-dropdown';

type ModalType = 'type' | 'sort';
type OrderTypeValue = (typeof orderTypesOptions)[number];
type OrderSortValue = (typeof sortOptions)[number];

const router = useRouter();
const route = useRoute();

const sort = {
  asc: 'false',
  desc: 'true',
};
const sortOptions = [
  { label: 'Сначала новые', value: sort.desc },
  { label: 'Сначала старые', value: sort.asc },
];

const showModal = reactive<Record<ModalType, boolean>>({
  type: false,
  sort: false,
});
const selectedType = ref(orderTypesOptions[0]);
const selectedSort = ref(sortOptions[0]);

const ordersList = ref<OrderSearchDto[]>([]);

const {
  pagination,
  paginationForRequest,
  isLoading,
  skeletonCount,
  initPagination,
  watchHandler,
  setLoader,
  onPageChangeInClient,
} = useSimplePagination(router);

watch(
  () => route.query,
  (newQuery) => {
    watchHandler(newQuery);
    initSearchedOrders();
  },
);

onMounted(initSearchedOrders);

async function getSearchedOrders() {
  const filters = selectedType.value?.include;

  return orderEndpoints.getSearchedOrders({
    ...paginationForRequest.value,
    sort: OrderSortTypes.CREATED_AT,
    desc: selectedSort.value?.value === sort.desc,
    filters: filters ? { status: filters } : null,
  });
}

async function initSearchedOrders() {
  setLoader(true);
  const { data } = await getSearchedOrders();
  setLoader(false);

  if (data) {
    const { needRedirect } = initPagination(data);

    if (needRedirect) {
      await router.push({});
      return null;
    }

    ordersList.value = data.items ?? [];
  }

  return data;
}

function onSelectedTypeChangeForUiSelect(orderTypeValue: string | number) {
  onSelectedTypeChange(
    orderTypesOptions.find((v) => v.value === orderTypeValue),
  );
}

function onSelectedTypeChange(newType?: OrderTypeValue) {
  if (!newType) return;

  selectedType.value = newType;
  initSearchedOrders();
}

function onSelectedSortChangeForUiSelect(sortValue: string | number) {
  onSelectedSortChange(sortOptions.find((v) => v.value === sortValue));
}

function onSelectedSortChange(newSort?: OrderSortValue) {
  if (!newSort) return;

  selectedSort.value = newSort;
  initSearchedOrders();
}

function setShowModal(type: ModalType, value: boolean) {
  showModal[type] = value;
}

function closeModalAndUpdateSelectedType(newType?: OrderTypeValue) {
  onSelectedTypeChange(newType);
  setShowModal('type', false);
}

function closeModalAndUpdateSelectedSort(newSort?: OrderSortValue) {
  onSelectedSortChange(newSort);
  setShowModal('sort', false);
}

const { b } = useStyle('my-orders');
</script>

<style scoped lang="scss">
$block: 'my-orders';

.#{$block} {
  width: 100%;

  &__top {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    @include tablet {
      gap: 16px;
    }
  }

  &__top-right {
    margin-top: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    @include small-desktop {
      gap: 12px;
    }
  }

  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__title {
    position: relative;
    width: max-content;
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__order-count {
    position: absolute;
    top: -5px;
    right: -10px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
      top: 0;
    }
  }

  &__sort-mobile {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 40px;
    background-color: color(white-tab);

    @include small-desktop {
      display: none;
    }
  }

  &__sort-desktop {
    display: none;
    @include small-desktop {
      display: block;
    }
  }

  &__card-wrapper {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      margin-top: 32px;
    }
  }

  &__mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__desktop {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__empty {
    margin: 20px 0;
    font-size: 24px;
  }
}
</style>
