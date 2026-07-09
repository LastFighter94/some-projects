<template>
  <div :class="b()">
    <PageHeaderSection
      :name="'Платежи'"
      :margin-bottom-desktop-size="'0'"
      :margin-bottom-mobile-size="'0'"
    />

    <template v-if="hasPayments">
      <div v-for="item in [1, 2]" :key="item">
        <div>
          <span :class="b('date-text')"> 5 марта 2026 </span>
        </div>

        <div :class="b('orders-by-data')">
          <div
            v-for="sItem in [1, 2, 3]"
            :key="sItem"
            :class="b('order-wrapper')"
          >
            <div :class="b('desktop-block')">
              <div :class="b('order-card-info')">
                <div :class="b('svg-wrapper')">
                  <SvgIcon v-if="sItem === 1" :name="'svgPaymentStatusFail'" />
                  <SvgIcon
                    v-if="sItem === 2"
                    :name="'svgPaymentStatusSuccess'"
                  />
                  <SvgIcon
                    v-if="sItem === 3"
                    :name="'svgPaymentStatusInProcess'"
                  />
                </div>
                <div :class="b('flex-column-wrapper')">
                  <span :class="b('order-text')">В процессе обработки</span>
                  <span :class="b('order-text', { secondary: true })">
                    Подписка №2282222
                  </span>
                </div>
              </div>

              <div :class="b('flex-column-wrapper', { alignItemsEnd: true })">
                <span :class="b('order-text', { bigSize: true })"> 1₽ </span>
                <div>
                  <span :class="b('order-text', { secondary: true })">
                    <SvgIcon :name="'svgMir'" /> **** 8228
                  </span>
                </div>
              </div>
            </div>

            <div :class="b('mobile-block')">
              <div :class="b('mobile-sub-block')">
                <div :class="b('order-card-info')">
                  <div :class="b('svg-wrapper')">
                    <SvgIcon
                      v-if="sItem === 1"
                      :name="'svgPaymentStatusFail'"
                    />
                    <SvgIcon
                      v-if="sItem === 2"
                      :name="'svgPaymentStatusSuccess'"
                    />
                    <SvgIcon
                      v-if="sItem === 3"
                      :name="'svgPaymentStatusInProcess'"
                    />
                  </div>
                  <div :class="b('flex-column-wrapper')">
                    <span :class="b('order-text')">В процессе обработки</span>
                    <span :class="b('order-text', { secondary: true })">
                      Подписка №2282222
                    </span>
                  </div>
                </div>

                <div :class="b('flex-column-wrapper', { alignItemsEnd: true })">
                  <span :class="b('order-text', { bigSize: true })"> 1₽ </span>
                  <div>
                    <span :class="b('order-text', { secondary: true })">
                      <SvgIcon :name="'svgMir'" /> **** 8228
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <NoDataInfo
      v-else
      title="Платежей пока нет"
      description="История оплат появится после оформления подписки"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { SvgIcon } from '~/shared/ui/svg';
import { NoDataInfo } from '~/features/no-data-info';

const { b } = useStyle('payments-page-block');

const hasPayments = ref<boolean>(true);
</script>

<style scoped lang="scss">
$block: 'payments-page-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;

  &__date-text {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.12px;
    color: color('base-secondary');
    margin-bottom: 12px;
    display: block;
  }

  &__orders-by-data {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__order-wrapper {
    gap: 16px;
    padding: 24px;
    background-color: color('white');
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    width: 100%;

    @include desktop {
      width: 536px;
    }

    @include over-desktop {
      width: 776px;
    }
  }

  &__desktop-block {
    display: none;
    justify-content: space-between;
    align-items: center;

    @include tablet {
      display: flex;
    }
  }

  &__mobile-block {
    display: flex;
    justify-content: center;

    @include tablet {
      display: none;
    }
  }

  &__mobile-sub-block {
    display: flex;
  }

  &__svg-wrapper {
    border-radius: 8px;
    padding: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color('bg-base');
  }

  &__flex-column-wrapper {
    display: flex;
    flex-direction: column;

    &--alignItemsEnd {
      align-items: flex-end;
    }
  }

  &__order-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('base-color');

    &--secondary {
      font-weight: 400;
      color: color('base-secondary');
    }

    &--bigSize {
      font-size: 16px;
      font-weight: 700;
    }
  }

  &__order-card-info {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}
</style>
