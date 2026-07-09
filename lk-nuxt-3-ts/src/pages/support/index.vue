<template>
  <div :class="b()">
    <PageHeaderSection
      :name="'Поддержка'"
      :margin-bottom-desktop-size="'0'"
      :margin-bottom-mobile-size="'0'"
    />

    <div :class="b('main-info')">
      <div :class="b('main-info--left')">
        <span :class="b('main-text')">Нужна помощь?</span>
        <span :class="b('little-text')">
          Напишите в поддержку и мы ответим в течение нескольких минут
        </span>
      </div>

      <div>
        <button :class="b('support-btn', { desktop: true })" type="button">
          Написать в поддержку
        </button>

        <button :class="b('support-btn', { mobile: true })" type="button">
          <SvgIcon :name="'svgArrowRightTwo'" />
        </button>
      </div>
    </div>

    <div :class="b('wrapper')">
      <span :class="b('title')">Контакты</span>

      <div :class="b('block', { menuItemsMainDesktop: true })">
        <LayoutMenuItemDesktop
          v-for="(menuItem, index) in contactsItemsOne"
          :key="menuItem.title"
          :menu-item="menuItem"
          is-profile-views
          :display-hr="index !== contactsItemsOne.length - 1"
          :no-hover="true"
        />
      </div>
    </div>

    <div :class="b('wrapper')">
      <span :class="b('title')">Написать</span>

      <div :class="b('block', { menuItemsMainDesktop: true })">
        <LayoutMenuItemDesktop
          v-for="(menuItem, index) in contactsItemsTwo"
          :key="menuItem.title"
          :menu-item="menuItem"
          is-profile-views
          :display-hr="index !== contactsItemsTwo.length - 1"
          :no-hover="true"
        />
      </div>
    </div>

    <div :class="b('require-data')">
      <div :class="b('require-data--top-section')">
        Реквизиты

        <SvgIcon name="svgArrowDown" />
      </div>

      <!--      <div :class="b('require-data&#45;&#45;content')">-->
      <!--        content-->
      <!--      </div>-->
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import {
  contactsItemsOne,
  contactsItemsTwo,
} from '~/layouts/components/catalog/desktop/menu/model.ts';
import { LayoutMenuItemDesktop } from '~/layouts/components/catalog/desktop/menu/menu-item';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('support-block');
</script>

<style scoped lang="scss">
$block: 'support-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__main-info {
    background: linear-gradient(157deg, #f8f8f8 -37.77%, #c3e1ff 129.75%);
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: end;
    border-radius: 24px;
    gap: 10px;

    &--left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      flex: 1 0 0;
    }
  }

  &__main-text {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    color: color('base-color');
  }

  &__little-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-secondary');
  }

  &__support-btn {
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
    color: color('white');
    height: 32px;
    border: none;
    border-radius: 12px;
    background-color: color('base-color');
    display: flex;
    align-items: center;
    padding: 4px 24px;

    &--desktop {
      display: none;

      @include tablet {
        display: flex;
      }
    }

    &--mobile {
      display: flex;
      color: color('white');
      padding: 4px 8px;

      @include tablet {
        display: none;
      }
    }
  }

  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    color: color('base-color');
  }

  &__block {
    background-color: color('white');
    display: flex;
    flex-direction: column;
    border-radius: 24px;
    width: 100%;
    padding: 16px;

    &--menuItemsMainDesktop {
      padding: 4px 16px;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__require-data {
    border-radius: 20px;
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    background-color: color('white');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.12px;
    color: color('base-color');

    &--top-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
</style>
