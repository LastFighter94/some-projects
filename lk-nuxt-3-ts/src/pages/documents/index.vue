<template>
  <div :class="b()">
    <PageHeaderSection
      :name="'Документы'"
      :margin-bottom-desktop-size="'0'"
      :margin-bottom-mobile-size="'0'"
    />

    <div v-for="item in docItemsArr" :key="item.id" :class="b('order-wrapper')">
      <div :class="b('order-card-info')" @click="goToDocument(item.routeName)">
        <span> {{ item.name }} </span>

        <SvgIcon :name="'svgArrowRight'" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { SvgIcon } from '~/shared/ui/svg';
import { routerName, routerRusNameByRouterName } from '~/router/model.ts';

const { b } = useStyle('documents-page-block');

const docItemsArr: { id: number; routeName: string; name: string }[] = [
  {
    id: 1,
    name: routerRusNameByRouterName[routerName.AGREEMENT_SERVICE_USE],
    routeName: routerName.AGREEMENT_SERVICE_USE,
  },
  {
    id: 2,
    name: routerRusNameByRouterName[routerName.POLITIC],
    routeName: routerName.POLITIC,
  },
  {
    id: 3,
    name: routerRusNameByRouterName[routerName.PERSONAL_DATA],
    routeName: routerName.PERSONAL_DATA,
  },
  {
    id: 4,
    name: routerRusNameByRouterName[routerName.RECURRENT],
    routeName: routerName.RECURRENT,
  },
];

const router = useRouter();

const goToDocument = async (name: any) => {
  await router.push({
    name,
  });
};
</script>

<style scoped lang="scss">
$block: 'documents-page-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;

  &__order-wrapper {
    padding: 12px;
    background-color: color('white');
    border-radius: 20px;
    display: flex;
    gap: 12px;
    flex-direction: column;
    width: 100%;

    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.12px;
    color: color('base-color');

    @include desktop {
      width: 536px;
    }

    @include over-desktop {
      width: 776px;
    }
  }

  &__order-card-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
}
</style>
