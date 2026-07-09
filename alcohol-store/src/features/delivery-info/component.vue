<template>
  <div :class="b()">
    <h1 :class="b('title')">Доставка курьером</h1>
    <p :class="b('address')">ул. Симонова, д. 256, лит. А</p>
    <p :class="b('text')">— позвоните перед приходом, пожалуйста</p>
    <UiNotification
      v-if="!isOrderIdPage"
      :class="b('notification')"
      text="В ближайшее время с вами свяжется менеджер"
    />
    <p :class="b('delivery-info')">
      Заказ будет доставлен <span :class="b('bold')">сегодня</span>
    </p>
    <p :class="b('shelf-life')">
      Срок хранения <span :class="b('bold')">до 1 октября включительно</span>
    </p>
    <p :class="b('payment-method')">
      <SvgIcon name="fileDoc" :class="b('icon')" /> Оплата на расчетный счет
    </p>
  </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '~/shared/ui/svg';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    isOrderIdPage?: boolean;
  }>(),
  {
    isOrderIdPage: false,
  },
);

const { b } = useStyle('delivery');
</script>

<style scoped lang="scss">
$block: 'delivery';

.#{$block} {
  margin-top: 16px;

  @include tablet {
    margin-top: 28px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__address {
    margin-top: 6px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__text {
    margin-top: 12px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 16px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__notification {
    margin-top: 20px;
  }

  &__delivery-info,
  &__shelf-life {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__shelf-life {
    margin-top: 4px;

    @include tablet {
      margin-top: 6px;
    }
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__payment-method {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 11px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }
  }
}
</style>
